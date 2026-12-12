// js/app.js - v7.5.0 - 자동 업데이트 확인 로직 추가

import { AppState } from './state.js';
import { StorageService } from './services/storage-service.js';
import { DEFAULT_MAINTENANCE_CATEGORIES } from './state.js'; // Import the constant
import { GeolocationService } from './services/geolocation-service.js';
import { DBService } from './services/db-service.js';
import { SupabaseStorageService } from './services/supabase-storage-service.js';
import { Helpers } from './utils/helpers.js';
import { versionManager } from './utils/version-manager.js';
import { Calculations } from './utils/calculations.js';
import { applyResponsiveFontSize } from './utils/responsive-font-size.js';
import { 
    // Supabase 관련 함수는 ./supabase.js에서 직접 가져옵니다.
    // ScheduleView는 ./views/index.js에서 가져옵니다.
    SettingsView, 
    HistoryView, 
    ManualView, 
    VehicleLogView
} from './views/index.js';
import { 
    updateAllComponents, 
    initializeComponents,
    showNotification,
    Modals,
    MessagePreview
} from './components/index.js';
import { ScheduleView } from './views/index.js'; // ScheduleView를 명시적으로 가져옵니다.

// Supabase related functions imported directly from supabase.js, including getSupabaseClient for direct access
import { initSupabase, isSupabaseConfigured, supabaseAuth, getSupabaseClient } from './supabase.js';

/**
 * 서비스 워커를 초기화하고 앱 업데이트 로직을 설정합니다.
 */
function initServiceWorker() {
    if (!('serviceWorker' in navigator)) {
        return;
    }

    // 페이지 새로고침을 담당하는 controllerchange 리스너를 즉시 등록합니다.
    // 서비스 워커 업데이트 후 'skipWaiting'이 호출되면 이 이벤트가 발생하여 페이지를 새로고침합니다.
    let refreshing;
    navigator.serviceWorker.addEventListener('controllerchange', (event) => {
        if (refreshing) return;
        refreshing = true; // 재진입 방지를 위해 플래그를 즉시 설정
        console.log('컨트롤러가 변경되었습니다. 페이지를 새로고침합니다...');
        sessionStorage.setItem('app_reloading_for_update', 'true');
        window.location.reload();
    });

    // 페이지의 다른 리소스 로딩을 방해하지 않도록 'load' 이벤트 후에 서비스 워커를 등록합니다.
    window.addEventListener('load', async () => {
        // 개발 환경(ngrok 등)에서는 Service Worker를 비활성화하여 MIME type 오류 방지
        const isDevelopment = window.location.hostname.includes('ngrok') || 
                              window.location.hostname === 'localhost' ||
                              window.location.protocol === 'file:';
        
        if (isDevelopment) {
            console.log('개발 환경에서 Service Worker를 비활성화합니다.');
            return;
        }

        navigator.serviceWorker.register('./service-worker.js', { type: 'module' })
            .then(registration => {
                console.log('Service Worker registered with scope:', registration.scope);

                // 주기적으로 업데이트를 확인하는 로직 (브라우저가 자동으로 처리)
                // 새로운 서비스 워커가 발견되면 'updatefound' 이벤트가 발생합니다.
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    if (newWorker) {
                        console.log('새로운 서비스 워커를 발견했습니다. 설치 중...');
                        newWorker.addEventListener('statechange', () => {
                            // 새 워커가 설치는 되었지만, 아직 활성화(activate)는 되지 않은 상태 (waiting)
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                console.log('새로운 서비스 워커가 설치되었습니다. 업데이트 알림을 표시합니다.');
                                // 사용자에게 업데이트를 알리고, 수락 시 skipWaiting을 호출하도록 함
                                showUpdateNotification(newWorker);
                            }
                        });
                    }
                });
            })
            .catch(error => {
                // MIME 타입 오류를 명시적으로 확인하여 개발자에게 안내
                if (error.message.includes('MIME type')) {
                    console.error('Service Worker 등록 실패: 서버가 올바른 JavaScript 파일을 반환하지 않았습니다. (MIME type error). 로컬 서버가 정상적으로 실행 중인지, service-worker.js 파일 경로가 올바른지 확인하세요.', error);
                    showNotification('오프라인 캐시 기능 초기화에 실패했습니다. 개발 환경을 확인해주세요.', 'warning');
                } else {
                    console.error('Service Worker 등록 실패:', error);
                }
            });
    });
}

/**
 * 앱 업데이트를 알리는 알림을 표시합니다.
 * @param {ServiceWorker} worker - 새로운 서비스 워커 객체
 */
function showUpdateNotification(worker) {
    showNotification('새로운 버전이 있습니다. 업데이트 버튼을 눌러주세요.', 'info', 0, true, () => {
        worker.postMessage({ action: 'skipWaiting' });
    });
}

// 글로벌 App 객체
export const App = {
    state: AppState,
    utils: Helpers,
    calculations: Calculations,
    services: {
        storage: new StorageService(),
        db: new DBService(),
        geolocation: new GeolocationService(),
        supabaseStorage: new SupabaseStorageService()
    },

    /**
     * 화면 헤더에 로그인 상태를 표시합니다.
     */
    updateLoginStatusDisplay() {
        const loginStatusDisplay = document.getElementById('login-status-display');
        if (loginStatusDisplay) {
            if (this.state.currentUser) {
                loginStatusDisplay.innerHTML = `
                    <span class="text-sm font-medium text-gray-600 dark:text-gray-300">로그인됨:</span>
                    <span class="text-sm font-bold text-indigo-700 dark:text-indigo-200">${this.state.currentUser.email}</span>
                    <button data-action="supabaseSignOut" class="ml-2 text-xs text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300">로그아웃</button>
                `;
            } else {
                loginStatusDisplay.innerHTML = `<span class="text-sm font-medium text-gray-600 dark:text-gray-300">로그아웃됨</span>`;
            }
        }
    },
    
    // 게터 함수들
    getters: {
        getRotationsForDay() {
            return Calculations.getRotationsForDay(
                App.state.editableStops,
                App.state.courses,
                App.state.selectedCourseOrder
            );
        },
        
        activeAgencies() {
            return App.state.agencies.filter(a => !a.isDeleted);
        }
    },

    /**
     * 로딩 오버레이를 표시합니다.
     * @param {string} message - 표시할 메시지
     */
    showLoadingOverlay(message = '로딩 중...') {
        let overlay = document.getElementById('loading-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'loading-overlay';
            overlay.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]';
            overlay.innerHTML = `
                <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl flex items-center space-x-4">
                    <svg class="animate-spin h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span id="loading-message" class="text-lg font-medium text-gray-700 dark:text-gray-200">${message}</span>
                </div>
            `;
            document.body.appendChild(overlay);
        }
        overlay.style.display = 'flex';
        const msgElement = document.getElementById('loading-message');
        if (msgElement) msgElement.textContent = message;
    },

    /**
     * 로딩 오버레이를 숨깁니다.
     */
    hideLoadingOverlay() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
    },

    // 앱 초기화
    async init() {
        try {
            console.log('🚀 배송 스케줄러 앱 초기화 중...');

            const existingDeviceId = localStorage.getItem('logistics_device_id');
            const isFirstUse = !existingDeviceId;
            const savedDeviceId = existingDeviceId ||
                (globalThis.crypto && crypto.randomUUID ? crypto.randomUUID() : `device-${Date.now()}-${Math.random().toString(16).slice(2)}`);
            localStorage.setItem('logistics_device_id', savedDeviceId);
            this.state.deviceId = savedDeviceId;
            globalThis.__logisticsDeviceId = savedDeviceId;

            // 서비스 워커 업데이트 로직 초기화
            initServiceWorker();
             
            // 모바일 환경 감지
            this.state.isMobile = this.detectMobile();
            
            // 기본 데이터 로드
            await this.loadInitialData();
            
            // Supabase 설정 로드 및 초기화
            if (this.services && this.services.storage && this.services.storage.loadSupabaseUrl) {
                const savedUrl = this.services.storage.loadSupabaseUrl();
                const savedKey = this.services.storage.loadSupabaseAnonKey();
                const savedEnabled = this.services.storage.loadSupabaseEnabled();

                // 저장된 값이 있으면 사용, 없으면 기본값 사용
                this.state.supabaseUrl = savedUrl || this.state.supabaseUrl;
                this.state.supabaseAnonKey = savedKey || this.state.supabaseAnonKey;
                this.state.isSupabaseEnabled = savedEnabled !== undefined ? savedEnabled : this.state.isSupabaseEnabled;
            } else {
                console.warn('Storage service not available, skipping Supabase initialization');
            }

            // 기타 설정 로드
            if (this.services && this.services.storage) {
                this.state.globalFontSize = this.services.storage.normalizeGlobalFontSize(
                    this.services.storage.loadGlobalFontSize()
                );
            }
            
            if (this.state.isSupabaseEnabled && this.state.supabaseUrl && this.state.supabaseAnonKey) {
                const initialized = initSupabase(this.state.supabaseUrl, this.state.supabaseAnonKey);
                if (initialized) {
                    console.log('✅ Supabase 클라우드 동기화 활성화됨');
                    
                    // 현재 사용자 정보 확인
                    const currentUser = await supabaseAuth.getCurrentUser();
                    if (currentUser) {
                        this.state.currentUser = currentUser;
                        console.log('✅ 자동 로그인됨:', currentUser.email);
                        
                        // 활성 개정 확인 및 자동 생성
                        const supabaseStorage = this.services.supabaseStorage;
                        const activeRevision = await supabaseStorage.getActiveRevision();
                        
                        if (!activeRevision) {
                            console.log('활성 개정이 없어서 기존 개정을 확인합니다.');
                            // 기존 개정 목록 확인
                            const revisions = await supabaseStorage.loadRevisions();
                            if (revisions.length > 0) {
                                // 기존 개정이 있으면 가장 최신 개정을 활성화
                                const latestRevision = revisions[0]; // 이미 내림차순 정렬됨
                                await supabaseStorage.setActiveRevision(latestRevision.id);
                                console.log('✅ 기존 개정을 활성화했습니다:', latestRevision.name);
                                // 활성화 후 데이터 로드
                                await this.loadFromSupabase();
                            } else {
                                // 기존 개정이 없으면 새 개정 생성
                                const firstRevision = await supabaseStorage.createRevision(
                                    '초기 개정',
                                    '자동 생성된 첫 번째 개정'
                                );

                                if (firstRevision) {
                                    await supabaseStorage.setActiveRevision(firstRevision.id);
                                    console.log('✅ 첫 번째 개정이 자동 생성되었습니다:', firstRevision.name);
                                }
                            }
                        } else {
                            // 활성 개정이 있으면 Supabase에서 데이터 자동 로드
                            console.log('활성 개정이 있어서 Supabase에서 데이터를 불러옵니다:', activeRevision.name);
                            await this.loadFromSupabase();
                        }
                    }
                    
                    // 실시간 동기화 구독 설정
                    await this.setupRealtimeSync();
                } else {
                    console.warn('⚠️ Supabase 초기화 실패, 로컬 스토리지 모드로 작동');
                    this.state.isSupabaseEnabled = false;
                }
            }
            
            // 버전 관리 시스템 초기화 및 릴리즈 노트 로드
            await versionManager.init();
            // 버전 관리자에서 최신 버전을 가져와 상태에 설정
            this.state.appVersion = versionManager.currentVersion;

            // 세션 상태 복원
            await this.restoreSessionState();

            const hasSeenAuthPrompt = localStorage.getItem('logistics_auth_prompt_seen') === 'true';
            const isAuthConfigured = this.state.supabaseUrl &&
                this.state.supabaseUrl !== 'YOUR_SUPABASE_URL' &&
                this.state.supabaseAnonKey &&
                this.state.supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY';
            if (isFirstUse && !hasSeenAuthPrompt && !this.state.currentUser && isAuthConfigured) {
                this.state.showAuthModal = true;
                localStorage.setItem('logistics_auth_prompt_seen', 'true');
            }
            
            // 현재 날짜 설정
            this.setInitialDate();
            
            this.updateLoginStatusDisplay(); // 초기 로그인 상태 표시
            // 오늘 날짜 스케줄 로드
            this.selectDateAndLoad(this.state.selectedDate);
            
            // 히스토리 로드
            this.loadHistory();
            
            // 컴포넌트 초기화
            initializeComponents();

            // 글로벌 폰트 크기 적용
            applyResponsiveFontSize(document.documentElement, this.state.globalFontSize);

            // 이벤트 핸들러 설정
            await this.initEventHandling();
            
            // Wake Lock 재요청 리스너 등록 (화면 전환/백그라운드 전환 시)
            document.addEventListener('visibilitychange', async () => {
                if (!this.state.isGpsAutoRecordEnabled) return;
                if (this.state.wakeLockSentinel === null || document.visibilityState === 'hidden') {
                    await this.requestWakeLock();
                }
            });

            window.addEventListener('pagehide', async () => {
                if (this.state.isGpsAutoRecordEnabled) {
                    await this.requestWakeLock();
                }
            });
            
            // 일일 자동 백업 확인
            this.actions.triggerAutoBackup('appInit');

            // 주기적인 업데이트 확인 시작 (1시간 간격)
            this.startUpdateTimer();

            // 업데이트 완료 알림 확인
            if (sessionStorage.getItem('app_reloading_for_update') === 'true') {
                sessionStorage.removeItem('app_reloading_for_update');
                // UI가 렌더링될 시간을 약간 확보한 후 알림 표시
                setTimeout(() => {
                    showNotification(`앱이 v${this.state.appVersion}(으)로 업데이트되었습니다.`, 'success', 5000);
                }, 500);
            }

            // GPS 자동 기록 활성화 상태라면 감시 시작 (versionManager 초기화 후)
            if (this.state.isGpsAutoRecordEnabled) {
                this.startGpsWatching();
            }
            
            // 네트워크 상태 모니터링 시작
            this.initNetworkMonitoring();
            
            // 기본 데이터 주기적 동기화 시작
            if (this.state.isSupabaseEnabled) {
                this.startPeriodicSync();
            }

            window.addEventListener('beforeunload', () => {
                this.cleanupSyncResources();
            });
            window.addEventListener('pagehide', () => {
                this.cleanupSyncResources();
            });
              
            console.log('✅ 앱 초기화 완료');
            
        } catch (error) {
            console.error('❌ 앱 초기화 실패:', error);
            showNotification('앱 초기화에 실패했습니다.', 'error');
        }
    },

    // 모바일 환경 감지
    detectMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
               window.innerWidth < 768;
    },

    /**
     * 백그라운드에서 서비스 워커 업데이트를 주기적으로 확인합니다.
     */
    startUpdateTimer() {
        if (!('serviceWorker' in navigator)) return;

        // 1시간마다 확인 (네트워크가 연결된 상태에서만)
        setInterval(async () => {
            if (navigator.onLine) {
                try {
                    const registration = await navigator.serviceWorker.ready;
                    await registration.update();
                    console.log('🔄 백그라운드 업데이트 확인 완료');
                } catch (e) {
                    console.error('자동 업데이트 확인 실패:', e);
                }
            }
        }, 3600000); // 1시간 (ms)
    },

    // 초기 데이터 로드
    async loadInitialData() {
        // 기본 설정 데이터 로드
        this.state.agencies = this.services.storage.loadAgencies();
        this.state.courses = this.services.storage.loadCourses();
        this.state.drivers = this.services.storage.loadDrivers();
        this.state.travelTimes = this.services.storage.loadTravelTimes();
        
        // UI 설정 로드
        const savedColumnWidths = this.services.storage.loadColumnWidths();
        if (savedColumnWidths) {
            // 기존 설정과 기본 설정을 병합하여 누락된 컬럼(group, priority 등) 방지
            this.state.columnWidths = { ...this.state.columnWidths, ...savedColumnWidths };
        }

        this.state.showMessageArrivalTime = this.services.storage.loadShowMessageArrivalTime();
        this.state.preferredNavApp = this.services.storage.loadPreferredNavApp();
        this.state.driverName = this.services.storage.loadDriverName();
        this.state.messageFontSize = parseInt(this.services.storage.loadMessageFontSize());
        this.state.googleMapsApiKey = this.services.storage.loadGoogleMapsApiKey() || 'AIzaSyAAosGgctO5t8FncQ29g-i4QOXvISLs0-M';
        this.state.globalFontSize = parseInt(this.services.storage.loadGlobalFontSize());
        
        // 자동화 설정 로드
        this.state.isAutoSmsOnDepartureEnabled = this.services.storage.loadAutoSmsOnDepartureEnabled();
        this.state.isAutoNavigationOnDepartureEnabled = this.services.storage.loadAutoNavigationOnDepartureEnabled();
        this.state.isGpsAutoRecordEnabled = this.services.storage.loadGpsAutoRecordEnabled();
        
        // 차계부 데이터 로드
        const loadedVehicleLog = this.services.storage.loadVehicleLog();
        if (loadedVehicleLog) {
            // Deep merge to prevent losing default structure if saved data is partial
            this.state.vehicleLog = {
                ...this.state.vehicleLog,
                ...loadedVehicleLog,
                mileage: loadedVehicleLog.mileage || this.state.vehicleLog.mileage,
                maintenance: loadedVehicleLog.maintenance || this.state.vehicleLog.maintenance,
                settings: {
                    ...this.state.vehicleLog.settings,
                    ...(loadedVehicleLog.settings || {}),
                    maintenanceIntervals: {
                        ...this.state.vehicleLog.settings.maintenanceIntervals,
                        ...(loadedVehicleLog.settings?.maintenanceIntervals || {})
                    },
                    customCategories: loadedVehicleLog.settings?.customCategories || []
                }
            };
        }
        
        // 사용자 정의 정비 항목 적용
        if (this.state.vehicleLog.settings.customCategories && this.state.vehicleLog.settings.customCategories.length > 0) {
            const custom = this.state.vehicleLog.settings.customCategories;
            // 기본 항목과 중복되지 않도록 필터링하고 합침 ('기타'는 항상 마지막)
            const uniqueCustom = custom.filter(c => !DEFAULT_MAINTENANCE_CATEGORIES.includes(c));
            
            // 삭제된 기본 카테고리 제외
            const deletedDefaults = this.state.vehicleLog.settings.deletedDefaultCategories || [];
            const availableDefaults = DEFAULT_MAINTENANCE_CATEGORIES.filter(c => !deletedDefaults.includes(c));
            
            this.state.maintenanceCategories = [...availableDefaults, ...uniqueCustom, '기타'];
            
            // 사용자 정의 항목에 대한 기본 정비 주기(0)가 없는 경우 초기화
            uniqueCustom.forEach(category => {
                if (this.state.vehicleLog.settings.maintenanceIntervals[category] === undefined) {
                    this.state.vehicleLog.settings.maintenanceIntervals[category] = 0;
                }
            });
        } else {
            // 사용자 정의 항목이 없는 경우에도 삭제된 기본 카테고리 제외
            const deletedDefaults = this.state.vehicleLog.settings.deletedDefaultCategories || [];
            const availableDefaults = DEFAULT_MAINTENANCE_CATEGORIES.filter(c => !deletedDefaults.includes(c));
            this.state.maintenanceCategories = [...availableDefaults, '기타'];
        }
        
        // 테마 로드 및 적용
        const savedTheme = this.services.storage.loadTheme();
        if (savedTheme) {
            this.state.theme = savedTheme;
            this.applyTheme(savedTheme);
        }
        
        // 자동 백업 설정 로드
        const autoBackupSettings = this.services.storage.loadAutoBackupSettings();
        this.state.isAutoBackupEnabled = autoBackupSettings.enabled;
        this.state.autoBackupTrigger = autoBackupSettings.trigger;
        this.state.lastAutoBackupDate = autoBackupSettings.lastDate;
        
        // 캐시 구축
        this.buildCache();
    },

    // 캐시 구축
    buildCache() {
        this.state.cache.agenciesMap = new Map(
            this.state.agencies.filter(a => !a.isDeleted).map(a => [a.id, a])
        );
        this.state.cache.coursesMap = new Map(
            this.state.courses.map(c => [c.id, c])
        );
    },

    // 세션 상태 복원
    async restoreSessionState() {
        try {
            const savedState = await this.services.db.loadSessionState();
            if (savedState) {
                // 복원할 속성들만 선택적으로 적용
                const allowedProperties = [
                    'viewMode', 'activeTab', 'agencySettingsCourseFilterId',
                    'agencySort', 'courseSort', 'isCourseManagerOpen',
                    'messagePreviewFilterCourseId', 'isCorrectionModeActive',
                    'historySelectedMonth',
                    'selectedVehicleLogMonth', 'vehicleLogSelectedYear', 'vehicleLogFilterMode'
                ];
                
                allowedProperties.forEach(prop => {
                    if (savedState[prop] !== undefined) {
                        this.state[prop] = savedState[prop];
                    }
                });
                
                // 모달 상태는 항상 초기화 (앱 시작 시 모달이 표시되는 문제 방지)
                this.state.showRestoreModal = false;
                
                console.log('✅ 세션 상태 복원 완료');
            }
        } catch (error) {
            console.warn('⚠️ 세션 상태 복원 실패:', error);
        }
    },

    // 초기 날짜 설정
    setInitialDate() {
        const today = new Date();
        const now = new Date();
        
        // 오후 6시 이후면 다음 날짜로 설정
        if (now.getHours() >= 18) {
            today.setDate(today.getDate() + 1);
        }
        
        this.state.selectedDate = Helpers.formatDate(today);
    },

    // GPS 감시 시작 (앱 초기화 시 호출용)
    async startGpsWatching() {
        if (!this.state.isGpsAutoRecordEnabled) return;
        
        if (!window.isSecureContext) {
            console.warn('GPS 기능은 보안 연결(HTTPS)에서만 사용할 수 있습니다.');
            this.state.isGpsAutoRecordEnabled = false;
            return;
        }

        try {
            const watcherId = this.services.geolocation.startWatching(
                (position) => this.actions.handleGpsUpdate(position),
                (error) => {
                    console.error('GPS 위치 추적 오류:', error);
                    if (error.code === 1) { // PERMISSION_DENIED
                        this.state.isGpsAutoRecordEnabled = false;
                        this.services.storage.saveGpsAutoRecordEnabled(false);
                        this.render();
                    }
                }
            );
            this.state.gpsWatcherId = watcherId;
            console.log('GPS 자동 기록 감시 시작됨');
            this.requestWakeLock();
            this.actions?.ensureGpsTravelTimeRecording();
            this.render();
        } catch (error) {
            console.error('GPS 시작 실패:', error);
            this.state.isGpsAutoRecordEnabled = false;
            this.services.storage.saveGpsAutoRecordEnabled(false);
        }
    },

    // 화면 꺼짐 방지 (Wake Lock) 요청
    async requestWakeLock() {
        if (!('wakeLock' in navigator)) return;

        try {
            if (this.state.wakeLockSentinel) {
                return;
            }

            this.state.wakeLockSentinel = await navigator.wakeLock.request('screen');
            console.log('Wake Lock active');
            this.state.wakeLockSentinel.addEventListener('release', () => {
                console.log('Wake Lock released');
                this.state.wakeLockSentinel = null;
            });
        } catch (err) {
            console.warn(`Wake Lock unavailable: ${err.name}, ${err.message}`);
        }
    },

    // 화면 꺼짐 방지 해제
    releaseWakeLock() {
        if (this.state.wakeLockSentinel) {
            this.state.wakeLockSentinel.release();
            this.state.wakeLockSentinel = null;
        }
    },

    // 이벤트 핸들링 초기화
    async initEventHandling() {
        const { initEventHandlers, ActionHandlers, initDragDropHandlers, initResizeHandlers } = await import('./handlers/index.js');

        this.actions = ActionHandlers;
        initEventHandlers();
        initDragDropHandlers();
        initResizeHandlers();
        
        // 맨 위로 가기 버튼 핸들러
        const scrollToTopBtn = document.getElementById('scroll-to-top-btn');
        if (scrollToTopBtn) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 200) {
                    scrollToTopBtn.classList.remove('hidden');
                } else {
                    scrollToTopBtn.classList.add('hidden');
                }
            });

            scrollToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    },

    // 테마 적용
    applyTheme(theme) {
        this.state.theme = theme;
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        this.services.storage.saveTheme(theme);
    },

    isScheduleDatePastOrToday(dateString) {
        if (!dateString) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selected = new Date(dateString);
        if (Number.isNaN(selected.getTime())) return false;
        selected.setHours(0, 0, 0, 0);
        return selected.getTime() <= today.getTime();
    },

    maybeAutoCompleteSchedule() {
        if (this.state.isCompleted || this.state.isEditingLocked || this.state.isEditingUnlocked) {
            return;
        }

        if (!this.state.editableStops || this.state.editableStops.length === 0) {
            this.state.isCompleted = false;
            return;
        }

        if (!this.isScheduleDatePastOrToday(this.state.selectedDate)) {
            this.state.isCompleted = false;
            this.state.isEditingLocked = false;
            return;
        }

        const now = new Date();
        const afterSixPM = now.getHours() >= 18;
        if (!afterSixPM) {
            return;
        }

        const courseIdsInSchedule = [...new Set(this.state.editableStops
            .filter(stop => stop.courseId !== null && stop.courseId !== undefined)
            .map(stop => Number(stop.courseId)))];

        if (courseIdsInSchedule.length === 0) {
            this.state.isCompleted = false;
            return;
        }

        if (this.state.isGpsAutoRecordEnabled &&
            courseIdsInSchedule.some(courseId => !this.state.courseCompletionStatus[courseId])) {
            return;
        }

        const hasStartedRoute = this.state.editableStops.some(stop =>
            stop.manualArrivalTime ||
            stop.manualDepartureTime ||
            (stop.actualWorkTimeInSeconds !== undefined && stop.actualWorkTimeInSeconds !== null) ||
            (stop.arrivalTimeInSeconds !== undefined && stop.arrivalTimeInSeconds !== null) ||
            (stop.departureTimeInSeconds !== undefined && stop.departureTimeInSeconds !== null)
        );

        if (!hasStartedRoute) {
            return;
        }

        this.state.isCompleted = true;
        this.state.isEditingLocked = true;
        this.state.courseCompletionStatus = {
            ...this.state.courseCompletionStatus,
            ...Object.fromEntries(courseIdsInSchedule.map(id => [id, true]))
        };

        this.debouncedSave();
        showNotification('스케줄이 자동 완료 처리되었습니다.', 'info');
    },

    // 메인 렌더링 함수
    render() {
        try {
            this.maybeAutoCompleteSchedule();
            this.actions?.ensureGpsTravelTimeRecording();

            // 뷰 모드나 UI 구조에 영향을 주는 핵심 상태가 변경되었을 때 전체 컨테이너를 다시 그림
            const isManagerToggled = this._lastCourseManagerState !== this.state.isCourseManagerOpen;
            const isCompletionToggled = this._lastIsCompleted !== this.state.isCompleted;
            const isLockToggled = this._lastIsEditingLocked !== this.state.isEditingLocked;
            const userChanged = this._lastCurrentUser !== this.state.currentUser;

            if (this.state.lastViewMode !== this.state.viewMode || isManagerToggled || isCompletionToggled || isLockToggled || userChanged) {
                this.updateView();
                this.state.lastViewMode = this.state.viewMode;
                this._lastCourseManagerState = this.state.isCourseManagerOpen;
                this._lastIsCompleted = this.state.isCompleted;
                this._lastIsEditingLocked = this.state.isEditingLocked;
                this._lastCurrentUser = this.state.currentUser;
            } else {
                // 동일한 뷰 내에서는 부분 데이터 업데이트만 수행
                this.partialUpdate();
            }

            this.updateModals();
            updateAllComponents();
            this.updateLastSaved();
            this.updateCourseDisplay();
            this.updateFullscreenButton();
            this.updateSelectedDateInput();
            this.updateFloatingGpsButton(); // 요청사항 2: GPS 버튼 업데이트
            this.checkMaintenanceAlerts(); // 정비 주기 알림 확인
        } catch (error) {
            console.error('❌ 렌더링 오류:', error);
        }
    },

    // 동일 뷰 내에서 데이터만 효율적으로 갱신
    /**
     * 정비 기록과 현재 주행거리를 비교하여 교체 시기 알림을 표시합니다.
     */
    checkMaintenanceAlerts() {
        // 스케줄 화면이 아니거나 이미 이번 세션에서 알림을 보여줬다면 중단
        if (this.state.viewMode !== 'schedule' || this.state._maintenanceAlertsShown) return;

        const alerts = Calculations.calculateMaintenanceAlerts(
            this.state.vehicleLog,
            this.state.maintenanceCategories
        );

        if (alerts.length === 0) return;

        const overdueItems = alerts
            .filter(a => a.overallStatus === 'urgent')
            .map(a => {
                const reason = a.kmStatus === 'urgent' ? `${Math.abs(a.kmRemaining)}km 초과` : '교체 기한 만료';
                return `${a.category}(${reason})`;
            });

        const upcomingItems = alerts
            .filter(a => a.overallStatus === 'warning')
            .map(a => {
                const reason = a.kmRemaining > 0 ? `${a.kmRemaining}km 남음` : '시기 임박';
                return `${a.category}(${reason})`;
            });

        // 알림 메시지 구성 및 표시
        if (overdueItems.length > 0) {
            showNotification(`⚠️ 정비 지연: ${overdueItems.join(', ')} 교체가 필요합니다!`, 'error', 10000);
        }
        if (upcomingItems.length > 0) {
            showNotification(`ℹ️ 정비 임박: ${upcomingItems.join(', ')} 시기가 다가옵니다.`, 'warning', 8000);
        }

        this.state._maintenanceAlertsShown = true;
    },

    partialUpdate() {
        switch (this.state.viewMode) {
            case 'schedule':
                ScheduleView.updateScheduleContent();
                break;
            case 'settings':
                SettingsView.updateContent();
                break;
            case 'history':
                this.updateView(); // 히스토리는 검색/필터링 시 리스트 전체 갱신 필요
                break;
            case 'vehicleLog':
                this.updateView(); // 차계부 데이터 변경 시 전체 뷰 갱신
                break;
        }
    },

    updateView() {
        const contentContainer = document.getElementById('content-container');
        if (!contentContainer) return;

        let html = '';
        switch (this.state.viewMode) {
            case 'schedule':
                html = ScheduleView.render();
                break;
            case 'settings':
                html = SettingsView.render();
                break;
            case 'history':
                html = HistoryView.render();
                break;
            case 'manual':
                html = ManualView.render();
                break;
            case 'vehicleLog':
                html = VehicleLogView.render();
                break;
            case 'analysis':
                html = `<div class="w-full h-[calc(100vh-180px)] min-h-[600px] bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                            <iframe src="Camera202.html?v=${this.state.appVersion}&t=${Date.now()}" class="w-full h-full border-0" title="파일 분석"></iframe>
                        </div>`;
                break;
        }

        contentContainer.innerHTML = html;

        // 버튼 스타일 업데이트
        const views = ['schedule', 'settings', 'history', 'manual', 'vehicleLog', 'analysis'];
        views.forEach(view => {
            const btn = document.getElementById(`${view}-view-btn`);
            if (btn) {
                if (this.state.viewMode === view) {
                    btn.classList.add('bg-indigo-100', 'text-indigo-700', 'dark:bg-indigo-900', 'dark:text-indigo-200');
                    btn.classList.remove('text-gray-500', 'dark:text-gray-400');
                } else {
                    btn.classList.remove('bg-indigo-100', 'text-indigo-700', 'dark:bg-indigo-900', 'dark:text-indigo-200');
                    btn.classList.add('text-gray-500', 'dark:text-gray-400');
                }
            }
        });

        // 뷰별 추가 업데이트
        if (this.state.viewMode === 'schedule') {
            ScheduleView.updateScheduleContent();
        } else if (this.state.viewMode === 'settings') {
            SettingsView.updateContent();
        } else if (this.state.viewMode === 'analysis') {
            // 분석 뷰 전용 업데이트 로직이 필요하다면 여기에 추가
        }
    },

    // 요청사항 2: 스케줄 화면용 플로팅 GPS 버튼 렌더링/제거
    updateFloatingGpsButton() {
        const containerId = 'floating-gps-container';
        let container = document.getElementById(containerId);

        // 스케줄 뷰가 아니면 버튼 제거
        if (this.state.viewMode !== 'schedule') {
            if (container) container.remove();
            return;
        }

        // 스케줄 뷰이고 버튼이 없으면 생성
        if (!container) {
            container = document.createElement('div');
            container.id = containerId;
            // 초기 스타일: 우측 하단, 디자인 개선 (원형 버튼, 그림자, 테두리, 드래그 가능)
            container.className = 'fixed z-50 flex items-center justify-center w-16 h-16 rounded-full shadow-2xl cursor-move transition-all duration-300 border-4 select-none active:scale-95';
            
            // 저장된 위치 불러오기
            const savedPos = localStorage.getItem('gpsButtonPosition');
            if (savedPos) {
                try {
                    const { bottom, right } = JSON.parse(savedPos);
                    container.style.bottom = `calc(${bottom} + env(safe-area-inset-bottom))`;
                    container.style.right = `calc(${right} + env(safe-area-inset-right))`;
                } catch (e) {
                    container.style.bottom = 'calc(5rem + env(safe-area-inset-bottom))';
                    container.style.right = 'calc(1rem + env(safe-area-inset-right))';
                }
            } else {
                container.style.bottom = 'calc(5rem + env(safe-area-inset-bottom))'; // 기본값
                container.style.right = 'calc(1rem + env(safe-area-inset-right))';
            }

            // 내부 HTML (아이콘 + 상태 텍스트)
            container.innerHTML = `
                <div class="flex flex-col items-center justify-center pointer-events-none">
                    <div class="text-sm font-black tracking-tighter">GPS</div>
                    <div class="text-[10px] font-bold mt-[-2px] status-text">OFF</div>
                </div>
            `;
            document.body.appendChild(container);

            // 드래그 앤 드롭 로직
            let isDragging = false;
            let startX, startY, initialRight, initialBottom;
            let hasMoved = false;

            const handleStart = (clientX, clientY) => {
                isDragging = true;
                hasMoved = false;
                startX = clientX;
                startY = clientY;
                
                const rect = container.getBoundingClientRect();
                initialRight = window.innerWidth - rect.right;
                initialBottom = window.innerHeight - rect.bottom;
                
                container.style.transition = 'none'; // 드래그 중 트랜지션 제거
            };

            const handleMove = (clientX, clientY) => {
                if (!isDragging) return;
                const dx = startX - clientX;
                const dy = startY - clientY;
                if (Math.abs(dx) > 5 || Math.abs(dy) > 5) hasMoved = true;
                container.style.right = `${initialRight + dx}px`;
                container.style.bottom = `${initialBottom + dy}px`;
            };

            const handleEnd = () => {
                if (!isDragging) return;
                isDragging = false;
                container.style.transition = ''; // 트랜지션 복구
                localStorage.setItem('gpsButtonPosition', JSON.stringify({ bottom: container.style.bottom, right: container.style.right }));
                
                if (!hasMoved) { // 클릭으로 간주
                    const newState = !this.state.isGpsAutoRecordEnabled;
                    this.actions.toggleGpsAutoRecord(null, { checked: newState });
                }
            };

            container.addEventListener('mousedown', e => handleStart(e.clientX, e.clientY));
            window.addEventListener('mousemove', e => handleMove(e.clientX, e.clientY));
            window.addEventListener('mouseup', handleEnd);
            container.addEventListener('touchstart', e => handleStart(e.touches[0].clientX, e.touches[0].clientY), { passive: false });
            window.addEventListener('touchmove', e => { if(isDragging) { e.preventDefault(); handleMove(e.touches[0].clientX, e.touches[0].clientY); } }, { passive: false });
            window.addEventListener('touchend', handleEnd);
        }

        // 상태에 따른 스타일 업데이트
        const isEnabled = this.state.isGpsAutoRecordEnabled;
        const statusText = container.querySelector('.status-text');
        container.classList.remove('bg-white', 'dark:bg-gray-800', 'text-gray-500', 'dark:text-gray-400', 'border-gray-200', 'dark:border-gray-600', 'bg-blue-600', 'text-white', 'border-blue-400', 'shadow-blue-500/50', 'shadow-xl');
        if (isEnabled) {
            container.classList.add('bg-blue-600', 'text-white', 'border-blue-400', 'shadow-blue-500/50');
            if (statusText) statusText.textContent = 'ON';
        } else {
            container.classList.add('bg-white', 'dark:bg-gray-800', 'text-gray-500', 'dark:text-gray-400', 'border-gray-200', 'dark:border-gray-600', 'shadow-xl');
            if (statusText) statusText.textContent = 'OFF';
        }
    },

    // 모달 업데이트
    updateModals() {
        const modalsContainer = document.getElementById('modals-container');
        if (modalsContainer) {
            modalsContainer.innerHTML = Modals.render();
        }
    },

    // 마지막 저장 시간 업데이트
    updateLastSaved() {
        const info = document.getElementById('last-saved-info');
        if (info && this.state.lastSaved) {
            info.textContent = this.state.lastSaved;
        }
    },

    // 코스 디스플레이 업데이트
    updateCourseDisplay() {
        const display = document.getElementById('course-name-display');
        if (display) {
            const rotations = this.getters.getRotationsForDay();
            const courseNames = rotations.map(r => r.course.name).filter(Boolean);
            
            if (courseNames.length === 0) {
                display.textContent = '스케줄 없음';
            } else if (courseNames.length === 1) {
                display.textContent = courseNames[0];
            } else {
                display.textContent = `${courseNames.length}회전`;
            }
        }
    },

    // 전체화면 버튼 업데이트
    updateFullscreenButton() {
        const isFullscreen = !!document.fullscreenElement;
        const toggleButton = document.getElementById('fullscreen-toggle');
        if (toggleButton) {
            toggleButton.textContent = isFullscreen ? '전체화면 종료' : '전체화면';
        }
    },

    // selected-date input 업데이트
    updateSelectedDateInput() {
        const dateInput = document.getElementById('selected-date');
        if (dateInput && dateInput.value !== this.state.selectedDate) {
            dateInput.value = this.state.selectedDate;
        }
    },

    // 스케줄 저장
    async saveSchedule(isAutoSave = false) {
        if (this.state.viewMode === 'history' || this.state.syncInProgress) return;

        const data = {
            stops: this.state.editableStops.map(s => ({
                id: s.id,
                agencyId: s.agencyId,
                courseId: s.courseId,
                actualWorkTimeInSeconds: s.actualWorkTimeInSeconds,
                groupId: s.groupId // 경유지 그룹 ID 저장
            })),
            departureTimes: this.state.departureTimesByCourse,
            additionalMessages: this.state.additionalMessagesByCourse,
            courseNotes: { ...this.state.courseNotesByCourse },
            courseCompletionStatus: this.state.courseCompletionStatus,
            selectedCourseOrder: this.state.selectedCourseOrder,
            lastModified: new Date().toISOString(), // 마지막 수정 시간 추가
            isCompleted: this.state.isCompleted,
            isEditingUnlocked: this.state.isEditingUnlocked,
            deviceId: this.state.deviceId || globalThis.__logisticsDeviceId,
            updatedAt: new Date().toISOString(),
            // _lastSavedEditableStopsSnapshot는 저장 시점에 업데이트되므로 여기에 포함하지 않습니다.
        };

        const writeTimestamp = new Date().toISOString();
        this.state.lastAppliedRemoteUpdateAt = writeTimestamp;

        await this.services.storage.saveSchedule(this.state.selectedDate, data)
            .catch(err => {
                console.error('로컬/클라우드 스케줄 저장 실패:', err);
            });
        
        const saveType = isAutoSave ? '자동' : '수동';
        this.state.lastSaved = `${saveType} 저장: ${new Date().toLocaleTimeString('ko-KR')}`;
        this.updateLastSaved();

        // 자동 백업 트리거
        if (this.actions && this.actions.triggerAutoBackup) {
            this.actions.triggerAutoBackup('saveSchedule');
        }

        // 저장 후 현재 editableStops의 스냅샷을 저장하여 다음 debouncedSave에서 변경 여부 확인
        this.state._lastSavedEditableStopsSnapshot = JSON.parse(JSON.stringify(this.state.editableStops));

        // 스케줄이 변경되었으므로 히스토리도 업데이트해야 합니다.
        this.loadHistory();
        // 만약 현재 뷰가 히스토리 뷰라면 렌더링을 다시 합니다.
        if (this.state.viewMode === 'history') {
            this.render();
        }
    },

    // 디바운스된 저장
    debouncedSave(force = false) {
        if (this.state.viewMode === 'history' || 
            this.state.draggedStopId !== null || 
            this.state.isEditingLocked) return;

        // 실제 데이터 변경이 없는 경우 저장하지 않음
        if (!force && JSON.stringify(this.state.editableStops) === JSON.stringify(this.state._lastSavedEditableStopsSnapshot)) {
            this.state.lastSaved = '변경사항 없음';
            this.updateLastSaved();
            return;
        }

        this.state.lastSaved = '변경사항 감지됨...';
        this.updateLastSaved();

        if (this.state.autoSaveTimer) {
            clearTimeout(this.state.autoSaveTimer);
        }

        this.state.autoSaveTimer = setTimeout(() => {
            this.saveSchedule(true);
        }, 1500);
    },

    // 디바운스된 렌더링
    debouncedRender() {
        if (this.state.autoRenderTimer) {
            clearTimeout(this.state.autoRenderTimer);
        }

        this.state.autoRenderTimer = setTimeout(() => {
            this.render();
        }, 1000);
    },

    async syncSelectedDateScheduleFromSupabase(date) {
        if (!isSupabaseConfigured() || !this.state.isSupabaseEnabled || !date) return;

        try {
            const remoteSchedule = await this.services.supabaseStorage.loadScheduleForDate(date);
            if (!remoteSchedule) return;

            const localSchedule = this.services.storage.loadScheduleForDate(date);
            const remoteTimestamp = remoteSchedule.lastModified ? new Date(remoteSchedule.lastModified).getTime() : 0;
            const localTimestamp = localSchedule && localSchedule.lastModified ? new Date(localSchedule.lastModified).getTime() : 0;

            if (!localSchedule || remoteTimestamp > localTimestamp) {
                this.services.storage.saveSchedule(date, remoteSchedule);
                if (this.state.selectedDate === date) {
                    this.loadScheduleForDate(date);
                }
                console.log('✅ 선택 날짜 원격 스케줄 동기화 완료:', date);
            }
        } catch (error) {
            console.error('선택 날짜 스케줄 원격 동기화 실패:', error);
        }
    },

    // 날짜별 스케줄 로드
    loadScheduleForDate(date) {
        const dailySchedule = this.services.storage.loadScheduleForDate(date);
        const isPastOrToday = this.isScheduleDatePastOrToday(date);

        // 미래 날짜에는 완료/잠금 상태가 남아있어서는 안 됩니다. 과거/당일 데이터만 완료 처리 허용.
        if (!isPastOrToday) {
            this.state.isCompleted = false;
            this.state.isEditingLocked = false;
        }
        
        if (dailySchedule) {
            this.state.editableStops = dailySchedule.stops.map(s => {
                let stop = { 
                    ...s, 
                    id: s.id ?? Helpers.generateId(),
                    actualWorkTimeInSeconds: s.actualWorkTimeInSeconds || null,
                    groupId: s.groupId || null // 그룹 ID 복원
                };
                
                // 이전 버전 호환성: courseId가 없는 경우 처리
                if (stop.courseId === undefined && stop.agencyId) {
                    const agency = this.state.cache.agenciesMap.get(stop.agencyId);
                    if (agency && agency.courseIds && agency.courseIds.length > 0) {
                        stop.courseId = agency.courseIds[0];
                    } else {
                        stop.courseId = null;
                    }
                }
                return stop;
            });
            
            this.state.additionalMessagesByCourse = dailySchedule.additionalMessages || {};
            this.state.courseNotesByCourse = dailySchedule.courseNotes &&
                typeof dailySchedule.courseNotes === 'object' &&
                !Array.isArray(dailySchedule.courseNotes)
                ? dailySchedule.courseNotes
                : {};
            this.state.courseCompletionStatus = dailySchedule.courseCompletionStatus || {};
            this.state.selectedCourseOrder = dailySchedule.selectedCourseOrder || [];
            this.state.isCompleted = isPastOrToday && (dailySchedule.isCompleted || false);
            this.state.isEditingUnlocked = dailySchedule.isEditingUnlocked || false;
            this.state.departureTimesByCourse = dailySchedule.departureTimes || {};
        } else {
            // 새 스케줄 초기화
            this.state.editableStops = [];
            this.state.departureTimesByCourse = {};
            this.state.additionalMessagesByCourse = {};
            this.state.courseNotesByCourse = {};
            this.state.courseCompletionStatus = {};
            this.state.selectedCourseOrder = [];
            this.state.isCompleted = false;
            this.state.isEditingUnlocked = false;
        }

        // 로드된 스케줄의 스냅샷을 저장하여 변경 감지 기준점으로 사용
        this.state._lastSavedEditableStopsSnapshot = JSON.parse(JSON.stringify(this.state.editableStops));
    },

    // 날짜 선택 및 스케줄 로드
    async selectDateAndLoad(date) {
        this.state.selectedDate = date;
        await this.syncSelectedDateScheduleFromSupabase(date);
        this.loadScheduleForDate(date);
        this.state.lastSaved = null;
        
        // 편집 잠금 상태 확인
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selected = new Date(date);
        selected.setHours(0, 0, 0, 0);

        const isPastOrToday = selected.getTime() <= today.getTime();
        // 미래 날짜는 절대로 완료 상태로 남겨두지 않는다. 이미 저장된 완료 플래그를 정리해 재잠금 방지.
        this.state.isCompleted = isPastOrToday ? this.state.isCompleted : false;
        this.state.isEditingLocked = isPastOrToday &&
            !this.state.isEditingUnlocked &&
            (selected.getTime() < today.getTime() || this.state.isCompleted);

        // 보정 모드 상태 복원
        this.state.activeCorrectionCourseId = null;
        this.state.correctionStatesByCourse = {};
        
        // 경유지가 있을 때만 보정 모드 복원 (빈 스케줄에서 보정 모드 활성화 방지)
        if (this.state.editableStops.length > 0) {
            const savedCorrectionState = this.services.storage.loadCorrectionState(this.state.selectedDate);
            if (savedCorrectionState && !this.state.isEditingLocked) {
                // 미지정 코스(courseId === null)에서는 보정 모드 자동 복원 방지
                if (savedCorrectionState.courseId === null) {
                    this.services.storage.clearCorrectionState(this.state.selectedDate);
                    return;
                }
                
                // 코스가 실제로 존재하는지 확인
                if (!this.state.cache.coursesMap.has(savedCorrectionState.courseId)) {
                    this.services.storage.clearCorrectionState(this.state.selectedDate);
                    return;
                }
                
                // 유효한 기록이 있는지 확인 (실제로 기록된 시간이 있는 경우만 복원)
                const hasValidRecords = Object.values(savedCorrectionState.recordedTimes || {}).some(record =>
                    record && (record.arrival || record.departure)
                );
                
                if (hasValidRecords) {
                    const courseId = savedCorrectionState.courseId;
                    this.state.activeCorrectionCourseId = courseId;
                    this.state.correctionStatesByCourse[courseId] = savedCorrectionState;
                } else {
                    // 유효한 기록이 없으면 저장된 상태를 삭제하여 자동 활성화 방지
                    this.services.storage.clearCorrectionState(this.state.selectedDate);
                }
            }
        }

        this.debouncedSave();
        this.render();
    },

    // 히스토리 로드
    loadHistory() {
        const dates = this.services.storage.getSavedScheduleDates();
        this.state.historySchedules = dates.map(date => {
            const schedule = this.services.storage.loadScheduleForDate(date);
            if (!schedule || !Array.isArray(schedule.stops)) return null;

            const courseIdsInSchedule = new Set();
            const agenciesInSchedule = new Set();
            const memosInSchedule = new Set();
            const scheduleStops = schedule.stops.filter(stop => stop?.agencyId);
            if (scheduleStops.length === 0) return null;

            scheduleStops.forEach(stop => {
                const agency = this.state.cache.agenciesMap.get(stop.agencyId);
                if (agency) {
                    agenciesInSchedule.add(agency.name);
                    if (agency.memo) memosInSchedule.add(agency.memo);
                    
                    if (stop.courseId) {
                        courseIdsInSchedule.add(stop.courseId);
                        const course = this.state.cache.coursesMap.get(stop.courseId);
                        if (course && course.memo) memosInSchedule.add(course.memo);
                    }
                }
            });

            const courseNamesList = [...courseIdsInSchedule]
                .map(id => this.state.cache.coursesMap.get(id)?.name)
                .filter(Boolean);
            const courseNames = courseNamesList.length > 0 ? courseNamesList.join(', ') : '미지정';
            const agencyNames = [...agenciesInSchedule].join(', ');
            const allMemos = [...memosInSchedule].join(' ');
            const savedCourseNotes = schedule.courseNotes &&
                typeof schedule.courseNotes === 'object' &&
                !Array.isArray(schedule.courseNotes)
                ? schedule.courseNotes
                : {};
            const courseNotes = Object.entries(savedCourseNotes)
                .map(([courseId, note]) => {
                    if (typeof note !== 'string' || !note.trim()) return null;
                    const course = courseId === 'null'
                        ? null
                        : this.state.cache.coursesMap.get(Number(courseId));
                    return {
                        courseName: course?.name || (courseId === 'null' ? '코스 미지정' : '코스'),
                        text: note.trim()
                    };
                })
                .filter(Boolean);
            const turnCount = courseIdsInSchedule.size;
            const isCompleted = schedule.isCompleted || false;

            // 거리 유형 계산
            let distanceType = this.calculations.calculateDistanceType(scheduleStops, courseIdsInSchedule, this.state.courses);

            return { 
                date, 
                agencyNames, 
                distanceType, 
                courseNames, 
                courseNotes,
                turnCount, 
                isCompleted,
                searchMetadata: `${date} ${agencyNames} ${courseNames} ${allMemos} ${courseNotes.map(item => item.text).join(' ')}`.toLowerCase()
            };
        }).filter(Boolean);
    },

    // 데이터 관리
    async saveSessionState() {
        try {
            await this.services.db.saveSessionState(this.state);
        } catch (error) {
            console.error('세션 상태 저장 실패:', error);
        }
    },

    // 알림 표시
    showNotification(message, type = 'info', duration = 10000) {
        showNotification(message, type, duration);
    },

    // 실시간 동기화 설정
    setSyncGuard(value) {
        this.state.syncInProgress = value;
        globalThis.__appCloudSyncGuard = value;
        if (this.services && this.services.storage) {
            this.services.storage.setRealtimeUpdate(value);
        }
    },

    getClientSyncMetadata() {
        return {
            deviceId: this.state.deviceId || globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id'),
            updatedAt: new Date().toISOString()
        };
    },

    shouldSkipRemoteSync(payload) {
        if (!payload || !payload.new) return true;

        const remoteDeviceId = payload.new.device_id || payload.new.data?.device_id || payload.new.deviceId || payload.new.data?.deviceId || payload.new.updated_by || null;
        if (this.state.deviceId && remoteDeviceId && remoteDeviceId === this.state.deviceId) {
            return true;
        }

        const remoteUpdatedAt = payload.new.updated_at || payload.new.data?.updated_at || payload.new.lastModified || payload.new.updatedAt || payload.new.data?.updatedAt || null;
        if (remoteUpdatedAt && this.state.lastAppliedRemoteUpdateAt && new Date(remoteUpdatedAt).getTime() <= new Date(this.state.lastAppliedRemoteUpdateAt).getTime()) {
            return true;
        }

        return false;
    },

    getRemoteUpdateMetadata(payload) {
        const newRow = payload?.new || {};
        return {
            deviceId: newRow.device_id || newRow.data?.device_id || newRow.deviceId || newRow.data?.deviceId || newRow.updated_by || null,
            updatedAt: newRow.updated_at || newRow.data?.updated_at || newRow.lastModified || newRow.updatedAt || newRow.data?.updatedAt || null
        };
    },

    async setupRealtimeSync() {
        if (!isSupabaseConfigured()) return;

        try {
            this.supabaseStorage = new SupabaseStorageService();
            this.realtimeSubscriptions = [];

            // 스케줄 테이블 구독 (실시간 동기화 필요)
            const scheduleSubscription = await this.supabaseStorage.subscribeToTable('schedules', (payload) => {
                this.handleRealtimeUpdate('schedules', payload);
            });
            if (scheduleSubscription) this.realtimeSubscriptions.push(scheduleSubscription);

            // 차계부 테이블 구독 (실시간 동기화 필요)
            const vehicleLogsSubscription = await this.supabaseStorage.subscribeToTable('vehicle_logs', (payload) => {
                this.handleRealtimeUpdate('vehicle_logs', payload);
            });
            if (vehicleLogsSubscription) this.realtimeSubscriptions.push(vehicleLogsSubscription);

            // 기본 데이터는 주기적 동기화로 처리 (실시간 구독 제거)
            // 대리점, 코스, 기사는 앱 초기화 및 주기적 동기화로 충분

            console.log('✅ 실시간 동기화 구독 설정 완료 (스케줄, 차계부)');
        } catch (error) {
            console.error('실시간 동기화 설정 실패:', error);
        }
    },

    // 실시간 업데이트 처리
    async handleRealtimeUpdate(tableName, payload) {
        console.log(`실시간 업데이트 감지: ${tableName}`, payload);

        const remoteMeta = this.getRemoteUpdateMetadata(payload);
        if (this.shouldSkipRemoteSync(payload)) {
            console.log('실시간 이벤트 무시:', tableName, {
                remoteDeviceId: remoteMeta.deviceId,
                remoteUpdatedAt: remoteMeta.updatedAt
            });
            return;
        }

        this.setSyncGuard(true);
        this._isRealtimeUpdate = true;

        try {
            const supabaseStorage = this.services.supabaseStorage;

            switch (tableName) {
                case 'schedules':
                    if (payload.new && payload.new.date) {
                        const date = payload.new.date;
                        const newScheduleData = await supabaseStorage.loadScheduleForDate(date);
                        const localScheduleData = this.services.storage.loadScheduleForDate(date);

                        const newLastModified = newScheduleData && newScheduleData.lastModified ? new Date(newScheduleData.lastModified).getTime() : 0;
                        const localLastModified = localScheduleData && localScheduleData.lastModified ? new Date(localScheduleData.lastModified).getTime() : 0;

                        if (newScheduleData && (newLastModified > localLastModified || (newLastModified === 0 && localLastModified === 0 && newScheduleData.stops && newScheduleData.stops.length > 0))) {
                            this.services.storage.saveSchedule(date, newScheduleData);
                            if (this.state.selectedDate === date) {
                                this.loadScheduleForDate(date);
                                this.render();
                            }
                            this.state.lastAppliedRemoteUpdateAt = remoteMeta.updatedAt || newScheduleData.lastModified || new Date().toISOString();
                            console.log('✅ 스케줄 실시간 동기화 완료 (새로운 버전 적용):', date);
                        } else if (newLastModified < localLastModified) {
                            console.log('⚠️ 스케줄 실시간 동기화 충돌 (로컬 버전 유지):', date);
                        }
                    }
                    break;
                case 'vehicle_logs':
                    const vehicleLog = await supabaseStorage.loadVehicleLog();
                    if (vehicleLog) {
                        this.services.storage.saveVehicleLog(vehicleLog);
                        this.state.lastAppliedRemoteUpdateAt = remoteMeta.updatedAt || new Date().toISOString();
                        this.state.vehicleLog = {
                            ...this.state.vehicleLog,
                            ...vehicleLog,
                            mileage: vehicleLog.mileage || this.state.vehicleLog.mileage,
                            maintenance: vehicleLog.maintenance || this.state.vehicleLog.maintenance,
                            settings: {
                                ...this.state.vehicleLog.settings,
                                ...(vehicleLog.settings || {}),
                                maintenanceIntervals: {
                                    ...this.state.vehicleLog.settings.maintenanceIntervals,
                                    ...(vehicleLog.settings?.maintenanceIntervals || {})
                                },
                                customCategories: vehicleLog.settings?.customCategories || []
                            }
                        };
                        this.render();
                        console.log('✅ 차계부 실시간 동기화 완료');
                    }
                    break;
            }
        } catch (error) {
            console.error('실시간 동기화 실패:', error);
        } finally {
            setTimeout(() => {
                this._isRealtimeUpdate = false;
                this.setSyncGuard(false);
            }, 200);
        }
    },

    // 실시간 구독 해제
    cleanupRealtimeSync() {
        if (this.realtimeSubscriptions) {
            this.realtimeSubscriptions.forEach(subscription => {
                if (subscription && getSupabaseClient()) { // Ensure getSupabaseClient is imported and returns a client
                    getSupabaseClient().removeChannel(subscription); // Use the imported getSupabaseClient
                }
            });
            this.realtimeSubscriptions = [];
        }
    },

    // Supabase에서 데이터 로드
    async loadFromSupabase(forceLoadAll = false) {
        this.showLoadingOverlay('클라우드 데이터 동기화 중...');
        let migrationMarkerKey = null;
        let needsMigrationScheduleReload = false;
        try {
            const supabaseStorage = this.services.supabaseStorage;
            console.log('📥 Supabase에서 데이터 로드 시작...');

            // 로드 중에는 Supabase 동기화 비활성화 (타임아웃 방지)
            this.services.storage.setRealtimeUpdate(true);
            const catalogMigrationState = await supabaseStorage.getCatalogMigrationState();
            if (catalogMigrationState?.revision_id) {
                migrationMarkerKey = `logistics_catalog_schedule_remap_${catalogMigrationState.revision_id}`;
                needsMigrationScheduleReload = localStorage.getItem(migrationMarkerKey) !== 'true';
            }

            // 대리점 데이터 로드
            const agencies = await supabaseStorage.loadAgencies();
            if (Array.isArray(agencies)) {
                this.showLoadingOverlay('대리점 정보 동기화...');
                this.services.storage.saveAgencies(agencies);
                this.state.agencies = agencies;
                console.log('✅ 대리점 데이터 로드 완료:', agencies.length, '개');
            }

            // 코스 데이터 로드
            const courses = await supabaseStorage.loadCourses();
            if (Array.isArray(courses)) {
                this.showLoadingOverlay('코스 정보 동기화...');
                this.services.storage.saveCourses(courses);
                this.state.courses = courses;
                console.log('✅ 코스 데이터 로드 완료:', courses.length, '개');
            }

            // 기사 데이터 로드
            const drivers = await supabaseStorage.loadDrivers();
            if (drivers && drivers.length > 0) {
                this.showLoadingOverlay('기사 정보 동기화...');
                this.services.storage.saveDrivers(drivers);
                this.state.drivers = drivers;
                console.log('✅ 기사 데이터 로드 완료:', drivers.length, '개');
            }

            // 차계부 데이터 로드
            const vehicleLog = await supabaseStorage.loadVehicleLog();
            if (vehicleLog) {
                this.showLoadingOverlay('차계부 정보 동기화...');
                this.services.storage.saveVehicleLog(vehicleLog);
                console.log('✅ 차계부 데이터 로드 완료');
            }

            // 설정 데이터 로드
            const settings = await supabaseStorage.loadSettings('app_settings');
            if (settings) {
                this.showLoadingOverlay('앱 설정 동기화...');
                // 설정 적용
                if (settings.columnWidths) {
                    this.state.columnWidths = { ...this.state.columnWidths, ...settings.columnWidths };
                    this.services.storage.saveColumnWidths(settings.columnWidths);
                }
                if (settings.showMessageArrivalTime !== undefined) {
                    this.state.showMessageArrivalTime = settings.showMessageArrivalTime;
                    this.services.storage.saveShowMessageArrivalTime(settings.showMessageArrivalTime);
                }
                if (settings.preferredNavApp) {
                    this.state.preferredNavApp = settings.preferredNavApp;
                    this.services.storage.savePreferredNavApp(settings.preferredNavApp);
                }
                if (settings.driverName) {
                    this.state.driverName = settings.driverName;
                    this.services.storage.saveDriverName(settings.driverName);
                }
                if (settings.messageFontSize) {
                    this.state.messageFontSize = settings.messageFontSize;
                    this.services.storage.saveMessageFontSize(settings.messageFontSize);
                }
                if (settings.googleMapsApiKey) {
                    this.state.googleMapsApiKey = settings.googleMapsApiKey;
                    this.services.storage.saveGoogleMapsApiKey(settings.googleMapsApiKey);
                }
                if (settings.globalFontSize) {
                    this.state.globalFontSize = this.services.storage.normalizeGlobalFontSize(settings.globalFontSize);
                    this.services.storage.saveGlobalFontSize(this.state.globalFontSize);
                }
                if (settings.isAutoSmsOnDepartureEnabled !== undefined) {
                    this.state.isAutoSmsOnDepartureEnabled = settings.isAutoSmsOnDepartureEnabled;
                    this.services.storage.saveAutoSmsOnDepartureEnabled(settings.isAutoSmsOnDepartureEnabled);
                }
                if (settings.isAutoBackupEnabled !== undefined) {
                    this.state.isAutoBackupEnabled = settings.isAutoBackupEnabled;
                }
                if (settings.autoBackupTrigger) {
                    this.state.autoBackupTrigger = settings.autoBackupTrigger;
                }
                if (settings.lastAutoBackupDate) {
                    this.state.lastAutoBackupDate = settings.lastAutoBackupDate;
                }
                if (settings.theme) {
                    this.state.theme = settings.theme;
                    this.services.storage.saveTheme(settings.theme);
                    this.applyTheme(settings.theme);
                }
                if (settings.travelTimes !== undefined && settings.travelTimes !== null) {
                    const mergedTravelTimes = {
                        ...this.state.travelTimes,
                        ...(settings.travelTimes || {})
                    };
                    this.services.storage.saveTravelTimes(mergedTravelTimes);
                    this.state.travelTimes = mergedTravelTimes;
                }
                if (settings.alwaysSendSms !== undefined) {
                    this.services.storage.setAlwaysSendSms(settings.alwaysSendSms);
                }
                if (settings.isGpsAutoRecordEnabled !== undefined) {
                    this.state.isGpsAutoRecordEnabled = settings.isGpsAutoRecordEnabled;
                    this.services.storage.saveGpsAutoRecordEnabled(settings.isGpsAutoRecordEnabled);
                }
                console.log('✅ 설정 데이터 로드 완료');
            }

            // 스케줄 데이터 로드
            // 로컬에 스케줄 데이터가 거의 없으면(새로운 단말기), 모든 데이터 로드
            const localScheduleCount = this.services.storage.getSavedScheduleDates().length;
            const loadAllData = forceLoadAll || needsMigrationScheduleReload || localScheduleCount < 5;

            if (loadAllData) {
                this.showLoadingOverlay('전체 스케줄 동기화...');
                console.log('📥', forceLoadAll ? '강제 모드' : '새로운 단말기 감지', '- 모든 스케줄 데이터 로드');
                const allDates = await supabaseStorage.getSavedScheduleDates();
                let loadedScheduleCount = 0;
                for (const dateStr of allDates) {
                    const scheduleData = await supabaseStorage.loadScheduleForDate(dateStr);
                    const localScheduleData = this.services.storage.loadScheduleForDate(dateStr);

                    if (scheduleData) loadedScheduleCount += 1;
                    if (scheduleData && (
                        needsMigrationScheduleReload ||
                        scheduleData.stops ||
                        scheduleData.length > 0
                    )) { // Supabase에 데이터가 있는 경우
                        const supabaseLastModified = scheduleData.lastModified ? new Date(scheduleData.lastModified).getTime() : 0;
                        const localLastModified = localScheduleData && localScheduleData.lastModified ? new Date(localScheduleData.lastModified).getTime() : 0;

                        // ID 전환 후 최초 동기화, 로컬 데이터 없음, 또는 원격 데이터가 더 최신이면 덮어쓰기
                        if (needsMigrationScheduleReload || !localScheduleData || supabaseLastModified > localLastModified) {
                            await this.services.storage.saveSchedule(dateStr, scheduleData);
                            const reason = !localScheduleData ? '새로운 데이터 복원' : '최신 버전 적용';
                            console.log(`✅ Supabase 스케줄 로드 (${reason}): ${dateStr}`);
                        } else if (supabaseLastModified < localLastModified) {
                            console.log(`⚠️ Supabase 스케줄 로드 충돌 (로컬 버전 유지): ${dateStr}`);
                            // 로컬 버전이 더 최신이므로 Supabase에 업데이트를 푸시할 수도 있습니다.
                        } // else if (timestamps are equal or both missing), no overwrite if local has data.
                    }
                }
                if (needsMigrationScheduleReload &&
                    loadedScheduleCount !== Number(catalogMigrationState.schedule_count)) {
                    throw new Error(
                        `마이그레이션된 스케줄을 모두 불러오지 못했습니다. ` +
                        `예상: ${catalogMigrationState.schedule_count}, 실제: ${loadedScheduleCount}`
                    );
                }
                console.log('✅ 스케줄 데이터 로드 완료 (전체):', allDates.length, '개');
            } else {
                this.showLoadingOverlay('최근 스케줄 동기화...');
                console.log('📥 기존 단말기 - 최근 30일 스케줄 데이터 로드');
                const today = new Date();
                for (let i = 0; i < 30; i++) {
                    const date = new Date(today);
                    date.setDate(today.getDate() - i);
                    const dateStr = date.toISOString().split('T')[0];

                    const scheduleData = await supabaseStorage.loadScheduleForDate(dateStr);
                    if (scheduleData && (scheduleData.stops || scheduleData.length > 0)) {
                        this.services.storage.saveSchedule(dateStr, scheduleData);
                    }
                }
                console.log('✅ 스케줄 데이터 로드 완료 (최근 30일)');
            }

            // 캐시 재구축
            this.buildCache();
            console.log('✅ 캐시 재구축 완료');

            // 현재 선택된 날짜의 스케줄 다시 로드
            if (this.state.selectedDate) {
                await this.syncSelectedDateScheduleFromSupabase(this.state.selectedDate);
                this.loadScheduleForDate(this.state.selectedDate);
                console.log('✅ 현재 날짜 스케줄 로드 완료:', this.state.selectedDate);
            }

            console.log('📥 Supabase 데이터 로드 완료');
            if (needsMigrationScheduleReload && migrationMarkerKey) {
                localStorage.setItem(migrationMarkerKey, 'true');
            }
        } catch (error) {
            console.error('❌ Supabase 데이터 로드 실패:', error);
            showNotification('클라우드 데이터 로드에 실패했습니다.', 'error');
        } finally {
            this.hideLoadingOverlay();
            // Supabase 동기화 플래그 해제
            this.services.storage.setRealtimeUpdate(false);
        }
    },

    // 업데이터 함수들
    updaters: {
        updateSchedule() {
            if (App.state.viewMode === 'schedule') {
                App.render();
            }
        },

        updateSettingsContent() {
            if (App.state.viewMode === 'settings') {
                App.render();
            }
        },

        updateMessagePreview() {
            MessagePreview.update();
        },
    },

    getAgencyModalListContent() {
        const query = this.state.agencySelectorSearchQuery || '';
        const availableAgencies = this.state.agencies.filter(a => !a.isDeleted);
        const filteredAgencies = query ? 
            availableAgencies.filter(a => this.utils.matchText(a.name, query)) : 
            availableAgencies;

        const agenciesList = filteredAgencies
            .sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99) || a.name.localeCompare(b.name, 'ko-KR'))
            .map(agency => `
                <button data-action="select-agency-from-modal" 
                        data-agency-id="${agency.id}" 
                        class="block w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-700 rounded min-h-[44px] touch-manipulation">
                    ${agency.name}
                </button>
            `).join('');

        return `
            <button data-action="select-agency-from-modal" 
                    data-agency-id="" 
                    class="block w-full text-left px-3 py-2 text-sm text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-700 rounded">
                - 대리점 선택 해제 -
            </button>
            ${filteredAgencies.length > 0 ? agenciesList : '<div class="px-3 py-2 text-sm text-gray-500">결과 없음</div>'}
        `;
    },

    // 네트워크 상태 모니터링 초기화
    initNetworkMonitoring() {
        if (!this.state.isSupabaseEnabled) {
            console.log('클라우드 동기화가 비활성화되어 있어 네트워크 모니터링을 건너뜁니다.');
            return;
        }

        // 초기 네트워크 상태 저장
        this.state.isOnline = navigator.onLine;
        console.log('📡 초기 네트워크 상태:', this.state.isOnline ? '온라인' : '오프라인');

        // 온라인 이벤트 리스너
        window.addEventListener('online', () => {
            console.log('📡 네트워크 연결 복구됨');
            this.state.isOnline = true;
            this.handleNetworkRecovery();
        });

        // 오프라인 이벤트 리스너
        window.addEventListener('offline', () => {
            console.log('📡 네트워크 연결 끊김');
            this.state.isOnline = false;
            this.handleNetworkDisconnection();
        });
    },

    // 네트워크 복구 처리
    async handleNetworkRecovery() {
        if (!this.state.isSupabaseEnabled) return;

        showNotification('네트워크 연결이 복구되었습니다. 동기화를 시작합니다...', 'info', 3000);

        try {
            await this.syncOfflineData();
            showNotification('오프라인 데이터 동기화 완료!', 'success', 3000);
        } catch (error) {
            console.error('오프라인 동기화 실패:', error);
            showNotification('동기화 중 오류가 발생했습니다.', 'error', 5000);
        }
    },

    // 네트워크 연결 끊김 처리
    handleNetworkDisconnection() {
        showNotification('네트워크 연결이 끊겼습니다. 오프라인 모드로 작동합니다.', 'warning', 3000);
        // 오프라인 상태임을 표시하거나 UI 업데이트
    },

    // 오프라인 데이터 동기화
    async syncOfflineData() {
        if (!this.state.isSupabaseEnabled || !this.state.currentUser) {
            console.log('클라우드 동기화가 비활성화되어 있거나 로그인되지 않았습니다.');
            return;
        }

        console.log('🔄 오프라인 데이터 동기화 시작...');

        try {
            // 최근 30일 동안의 스케줄 데이터 확인 및 동기화
            const today = new Date();
            const syncDates = [];

            for (let i = 0; i < 30; i++) {
                const date = new Date(today);
                date.setDate(today.getDate() - i);
                const dateStr = date.toISOString().split('T')[0];
                syncDates.push(dateStr);
            }

            const supabaseStorage = this.services.supabaseStorage;
            let syncCount = 0;

            for (const dateStr of syncDates) {
                const localData = this.services.storage.loadScheduleForDate(dateStr);
                
                if (localData && (localData.stops || localData.length > 0)) {
                    const remoteData = await supabaseStorage.loadScheduleForDate(dateStr);
                    
                    const localLastModified = localData.lastModified ? new Date(localData.lastModified).getTime() : 0;
                    const remoteLastModified = remoteData && remoteData.lastModified ? new Date(remoteData.lastModified).getTime() : 0;

                    // 로컬 데이터가 더 최신이거나 원격 데이터가 없으면 서버에 업로드
                    if (!remoteData || localLastModified > remoteLastModified) {
                        await supabaseStorage.saveSchedule(dateStr, localData);
                        console.log(`📤 스케줄 동기화 (로컬→서버): ${dateStr}`);
                        syncCount++;
                    }
                    // 원격 데이터가 더 최신이면 로컬에 다운로드
                    else if (remoteLastModified > localLastModified) {
                        this.services.storage.saveSchedule(dateStr, remoteData);
                        console.log(`📥 스케줄 동기화 (서버→로컬): ${dateStr}`);
                        syncCount++;
                    }
                }
            }

            // 기본 데이터(대리점, 코스 등) 동기화
            await this.syncBasicData(supabaseStorage);

            console.log(`✅ 오프라인 데이터 동기화 완료: ${syncCount}개 스케줄 동기화됨`);

            // 캐시 재구축
            this.buildCache();

            // 현재 날짜 스케줄 다시 로드
            if (this.state.selectedDate) {
                this.loadScheduleForDate(this.state.selectedDate);
            }

            // 히스토리 다시 로드
            this.loadHistory();

        } catch (error) {
            console.error('오프라인 동기화 실패:', error);
            throw error;
        }
    },

    // 기본 데이터 동기화
    async syncBasicData(supabaseStorage) {
        try {
            const migrationState = await supabaseStorage.getCatalogMigrationState();
            if (migrationState?.revision_id) {
                const markerKey = `logistics_catalog_schedule_remap_${migrationState.revision_id}`;
                if (localStorage.getItem(markerKey) !== 'true') {
                    await this.loadFromSupabase(true);
                    return;
                }
            }

            // Catalog changes are pulled from the server; stale local arrays must not overwrite them.
            const remoteAgencies = await supabaseStorage.loadAgencies();
            let catalogChanged = false;
            if (Array.isArray(remoteAgencies)) {
                catalogChanged = JSON.stringify(this.state.agencies) !== JSON.stringify(remoteAgencies);
                this.state.agencies = remoteAgencies;
                this.services.storage.setRealtimeUpdate(true);
                try {
                    await this.services.storage.saveAgencies(remoteAgencies);
                } finally {
                    this.services.storage.setRealtimeUpdate(false);
                }
                console.log('📥 대리점 공용/개인 데이터 동기화 완료');
            }

            const remoteCourses = await supabaseStorage.loadCourses();
            if (Array.isArray(remoteCourses)) {
                catalogChanged = catalogChanged ||
                    JSON.stringify(this.state.courses) !== JSON.stringify(remoteCourses);
                this.state.courses = remoteCourses;
                this.services.storage.setRealtimeUpdate(true);
                try {
                    await this.services.storage.saveCourses(remoteCourses);
                } finally {
                    this.services.storage.setRealtimeUpdate(false);
                }
                console.log('📥 코스 공용/개인 데이터 동기화 완료');
            }

            if (catalogChanged) {
                this.buildCache();
                this.render();
            }

            // 기사 데이터 동기화
            const localDrivers = this.state.drivers;
            const remoteDrivers = await supabaseStorage.loadDrivers();
            
            if (remoteDrivers && remoteDrivers.length > 0) {
                this.state.drivers = this.mergeDataByTimestamp(localDrivers, remoteDrivers);
                this.services.storage.saveDrivers(this.state.drivers);
                await supabaseStorage.saveDrivers(this.state.drivers);
                console.log('📤 기사 데이터 동기화 완료');
            }

        } catch (error) {
            console.error('기본 데이터 동기화 실패:', error);
        }
    },

    // 타임스탬프 기반 데이터 병합
    mergeDataByTimestamp(localData, remoteData) {
        const merged = [...localData];
        const localIds = new Set(localData.map(item => item.id));

        for (const remoteItem of remoteData) {
            const localItem = localData.find(item => item.id === remoteItem.id);
            
            if (!localItem) {
                // 로컬에 없는 항목 추가
                merged.push(remoteItem);
            } else {
                // 타임스탬프 비교하여 최신 데이터 유지
                const localTime = localItem.lastModified ? new Date(localItem.lastModified).getTime() : 0;
                const remoteTime = remoteItem.lastModified ? new Date(remoteItem.lastModified).getTime() : 0;
                
                if (remoteTime > localTime) {
                    const index = merged.findIndex(item => item.id === remoteItem.id);
                    if (index !== -1) {
                        merged[index] = remoteItem;
                    }
                }
            }
        }

        return merged;
    },

    // 기본 데이터 주기적 동기화 시작
    startPeriodicSync() {
        // 5분마다 기본 데이터 동기화
        if (this.periodicSyncInterval) {
            clearInterval(this.periodicSyncInterval);
        }

        this.periodicSyncInterval = setInterval(async () => {
            if (this.state.isOnline && this.state.isSupabaseEnabled) {
                console.log('🔄 기본 데이터 주기적 동기화 시작...');
                await this.syncBasicData(this.services.supabaseStorage);
            }
        }, 5 * 60 * 1000); // 5분
    },

    cleanupSyncResources() {
        if (this.periodicSyncInterval) {
            clearInterval(this.periodicSyncInterval);
            this.periodicSyncInterval = null;
        }

        if (this.realtimeSubscriptions && this.realtimeSubscriptions.length) {
            this.cleanupRealtimeSync();
        }

        if (this.state.autoSaveTimer) {
            clearTimeout(this.state.autoSaveTimer);
            this.state.autoSaveTimer = null;
        }
    },

    // 주기적 동기화 중지
    stopPeriodicSync() {
        if (this.periodicSyncInterval) {
            clearInterval(this.periodicSyncInterval);
            this.periodicSyncInterval = null;
        }
    }
};

// 디버깅 및 레거시 접근을 위해 window 객체에도 할당
window.App = App;