// 로컬 스토리지 기반 데이터 서비스
import { isSupabaseConfigured } from '../supabase.js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config.js';
import { SupabaseStorageService } from './supabase-storage-service.js';

export class StorageService {
    constructor(prefix = 'logistics_') {
        this.prefix = prefix;
        this.schedulePrefix = 'schedule_';
        this._isRealtimeUpdate = false; // 실시간 업데이트 플래그
        this._lastCloudSyncKey = null;
    }

    // 실시간 업데이트 플래그 설정
    setRealtimeUpdate(value) {
        this._isRealtimeUpdate = value;
    }

    // JSON 데이터 저장/로드 헬퍼 메서드
    _saveJSON(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    _loadJSON(key, defaultValue) {
        const data = localStorage.getItem(key);
        try {
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            console.error("Failed to parse JSON from localStorage for key:", key, e);
            return defaultValue;
        }
    }

    // Supabase 동기화 헬퍼 메서드 (중복 로직 제거)
    async _syncToSupabase(syncMethod, ...args) {
        // 실시간 이벤트 처리 중 또는 클라우드 동기화 락이 걸려 있으면 저장하지 않음
        if (this._isRealtimeUpdate || globalThis.__appCloudSyncGuard) {
            console.log('동기화 락 활성화 - Supabase 저장 스킵');
            return null;
        }

        // 동일한 데이터가 다시 업로드되는 중복 루프 방지
        const syncKey = `${syncMethod}:${JSON.stringify(args)}`;
        if (this._lastCloudSyncKey === syncKey) {
            return true;
        }

        // Supabase 동기화가 활성화되어 있으면 Supabase에도 저장
        if (isSupabaseConfigured()) {
            try {
                const supabaseStorage = new SupabaseStorageService();
                const result = await supabaseStorage[syncMethod](...args);
                if (result === false) return false;
                this._lastCloudSyncKey = syncKey;
                return true;
            } catch (error) {
                console.error(`Supabase ${syncMethod} 실패:`, error);
                return false;
            }
        }
        return null;
    }

    _saveString(key, value) {
        localStorage.setItem(key, value);
    }

    _loadString(key, defaultValue) {
        return localStorage.getItem(key) || defaultValue;
    }

    _getDeviceScopedKey(key) {
        const deviceId = globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id') || 'default-device';
        return `${this.prefix}${key}_${deviceId}`;
    }

    _saveDeviceScopedJSON(key, value) {
        this._saveJSON(this._getDeviceScopedKey(key), value);
    }

    _loadDeviceScopedJSON(key, defaultValue) {
        const deviceKey = this._getDeviceScopedKey(key);
        const deviceValue = this._loadJSON(deviceKey, null);
        if (deviceValue !== null) return deviceValue;
        const legacyValue = this._loadJSON(`${this.prefix}${key}`, defaultValue);
        if (legacyValue !== defaultValue) {
            this._saveJSON(deviceKey, legacyValue);
        }
        return legacyValue;
    }

    _saveDeviceScopedString(key, value) {
        this._saveString(this._getDeviceScopedKey(key), value);
    }

    _loadDeviceScopedString(key, defaultValue) {
        const deviceKey = this._getDeviceScopedKey(key);
        const deviceValue = this._loadString(deviceKey, null);
        if (deviceValue !== null) return deviceValue;
        const legacyValue = this._loadString(`${this.prefix}${key}`, defaultValue);
        if (legacyValue !== defaultValue) {
            this._saveString(deviceKey, legacyValue);
        }
        return legacyValue;
    }

    // 스케줄 관련 메서드
    async saveSchedule(date, data) {
        const timestamp = new Date().toISOString();
        const payload = {
            ...(data || {}),
            device_id: globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id') || null,
            deviceId: globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id') || null,
            updated_at: timestamp,
            updatedAt: timestamp
        };
        this._saveJSON(`${this.schedulePrefix}${date}`, payload);
        await this._syncToSupabase('saveSchedule', date, payload);
    }

    loadScheduleForDate(date) {
        return this._loadJSON(`${this.schedulePrefix}${date}`, null);
    }

    getSavedScheduleDates() {
        return Object.keys(localStorage)
            .filter(key => key.startsWith(this.schedulePrefix))
            .map(key => key.substring(this.schedulePrefix.length))
            .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    }

    async deleteSchedule(date) {
        localStorage.removeItem(`${this.schedulePrefix}${date}`);
        await this._syncToSupabase('deleteSchedule', date);
    }

    // 설정 데이터 관련 메서드
    async saveAgencies(agencies) {
        this._saveJSON(`${this.prefix}agencies`, agencies);
        return this._syncToSupabase('saveAgencies', agencies);
    }

    loadAgencies() {
        return this._loadJSON(`${this.prefix}agencies`, []);
    }

    async saveCourses(courses) {
        this._saveJSON(`${this.prefix}courses`, courses);
        return this._syncToSupabase('saveCourses', courses);
    }

    loadCourses() {
        return this._loadJSON(`${this.prefix}courses`, []);
    }

    async saveDrivers(drivers) {
        this._saveJSON(`${this.prefix}drivers`, drivers);
        await this._syncToSupabase('saveDrivers', drivers);
    }

    loadDrivers() {
        return this._loadJSON(`${this.prefix}drivers`, []);
    }

    saveTravelTimes(times) {
        this._saveJSON(`${this.prefix}travelTimes`, times);
    }

    loadTravelTimes() {
        return this._loadJSON(`${this.prefix}travelTimes`, {});
    }

    // UI 설정
    saveColumnWidths(widths) {
        this._saveDeviceScopedJSON('columnWidths', widths);
    }

    loadColumnWidths() {
        return this._loadDeviceScopedJSON('columnWidths', null);
    }

    saveShowMessageArrivalTime(show) {
        this._saveDeviceScopedJSON('showMessageArrivalTime', show);
    }

    loadShowMessageArrivalTime() {
        return this._loadDeviceScopedJSON('showMessageArrivalTime', true);
    }

    saveTimePickerQuickTimes(times) {
        this._saveDeviceScopedJSON('timePickerQuickTimes', times);
    }

    loadTimePickerQuickTimes() {
        return this._loadDeviceScopedJSON('timePickerQuickTimes', null);
    }

    // 차계부
    async saveVehicleLog(logData) {
        const timestamp = new Date().toISOString();
        const payload = {
            ...(logData || {}),
            device_id: globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id') || null,
            deviceId: globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id') || null,
            updated_at: timestamp,
            updatedAt: timestamp
        };
        this._saveJSON(`${this.prefix}vehicleLog`, payload);
        await this._syncToSupabase('saveVehicleLog', payload);
    }

    loadVehicleLog() {
        return this._loadJSON(`${this.prefix}vehicleLog`, null);
    }

    // 기타 설정
    savePreferredNavApp(app) {
        this._saveDeviceScopedString('preferredNavApp', app);
    }

    loadPreferredNavApp() {
        return this._loadDeviceScopedString('preferredNavApp', '');
    }

    saveTheme(theme) {
        this._saveDeviceScopedString('theme', theme);
    }

    loadTheme() {
        return this._loadDeviceScopedString('theme', null);
    }

    saveDriverName(name) {
        this._saveDeviceScopedString('driverName', name);
    }

    loadDriverName() {
        return this._loadDeviceScopedString('driverName', '');
    }

    saveMessageFontSize(size) {
        this._saveDeviceScopedString('messageFontSize', size);
        // Supabase 동기화가 활성화되어 있으면 Supabase에도 저장
        if (isSupabaseConfigured()) {
            const supabaseStorage = new SupabaseStorageService();
            supabaseStorage.updateAppSettings({ messageFontSize: parseInt(size, 10) })
                .catch(error => console.error('Supabase messageFontSize 저장 실패:', error));
        }
    }

    loadMessageFontSize() {
        return this._loadDeviceScopedString('messageFontSize', '100');
    }

    saveGlobalFontSize(size) {
        const normalizedSize = this.normalizeGlobalFontSize(size);
        this._saveDeviceScopedString('globalFontSize', String(normalizedSize));
        if (isSupabaseConfigured()) {
            const supabaseStorage = new SupabaseStorageService();
            supabaseStorage.updateAppSettings({ globalFontSize: normalizedSize })
                .catch(error => console.error('Supabase globalFontSize 저장 실패:', error));
        }
    }

    loadGlobalFontSize() {
        const storedSize = this._loadDeviceScopedString('globalFontSize', '100');
        const normalizedSize = this.normalizeGlobalFontSize(storedSize);
        if (String(normalizedSize) !== storedSize) {
            this._saveDeviceScopedString('globalFontSize', String(normalizedSize));
        }
        return String(normalizedSize);
    }

    normalizeGlobalFontSize(size) {
        const parsedSize = Number.parseInt(size, 10);
        return Number.isFinite(parsedSize) ? Math.max(80, Math.min(200, parsedSize)) : 100;
    }

    getAlwaysSendSms() {
        return this._loadDeviceScopedJSON('alwaysSendSms', false);
    }

    setAlwaysSendSms(value) {
        this._saveDeviceScopedJSON('alwaysSendSms', value);
    }

    saveAutoBackupSettings(settings) {
        this._saveJSON(`${this.prefix}autoBackupSettings`, settings);
    }

    loadAutoBackupSettings() {
        return this._loadJSON(`${this.prefix}autoBackupSettings`, {
            enabled: false,
            trigger: 'daily',
            lastDate: null
        });
    }

    saveGoogleMapsApiKey(key) {
        this._saveString(`${this.prefix}googleMapsApiKey`, key);
    }

    loadGoogleMapsApiKey() {
        return this._loadString(`${this.prefix}googleMapsApiKey`, null);
    }

    saveGpsAutoRecordEnabled(enabled) {
        this._saveDeviceScopedJSON('gpsAutoRecordEnabled', enabled);
    }

    loadGpsAutoRecordEnabled() {
        return this._loadDeviceScopedJSON('gpsAutoRecordEnabled', true);
    }

    // 출발 시 자동 문자 발송 설정 저장
    saveAutoSmsOnDepartureEnabled(enabled) {
        this._saveDeviceScopedJSON('autoSmsOnDepartureEnabled', enabled);
    }

    // 출발 시 자동 문자 발송 설정 로드
    loadAutoSmsOnDepartureEnabled() {
        return this._loadDeviceScopedJSON('autoSmsOnDepartureEnabled', true);
    }

    saveAutoNavigationOnDepartureEnabled(enabled) {
        this._saveDeviceScopedJSON('autoNavigationOnDepartureEnabled', enabled);
    }

    loadAutoNavigationOnDepartureEnabled() {
        return this._loadDeviceScopedJSON('autoNavigationOnDepartureEnabled', false);
    }

    // 보정 상태
    saveCorrectionState(date, state) {
        this._saveJSON(`${this.prefix}correction_${date}`, state);
    }

    loadCorrectionState(date) {
        return this._loadJSON(`${this.prefix}correction_${date}`, null);
    }

    clearCorrectionState(date) {
        localStorage.removeItem(`${this.prefix}correction_${date}`);
    }

    getDatesWithPendingCorrections() {
        const correctionPrefix = `${this.prefix}correction_`;
        return Object.keys(localStorage)
            .filter(key => key.startsWith(correctionPrefix))
            .map(key => key.substring(correctionPrefix.length));
    }

    // Supabase 관련 설정 저장/로드
    saveSupabaseUrl(url) {
        this._saveString(`${this.prefix}supabaseUrl`, url);
    }

    loadSupabaseUrl() {
        return this._loadString(`${this.prefix}supabaseUrl`, SUPABASE_URL);
    }

    saveSupabaseAnonKey(key) {
        this._saveString(`${this.prefix}supabaseAnonKey`, key);
    }

    loadSupabaseAnonKey() {
        return this._loadString(`${this.prefix}supabaseAnonKey`, SUPABASE_ANON_KEY);
    }

    saveSupabaseEnabled(enabled) {
        this._saveJSON(`${this.prefix}supabaseEnabled`, enabled);
    }

    loadSupabaseEnabled() {
        return this._loadJSON(`${this.prefix}supabaseEnabled`, false);
    }
}