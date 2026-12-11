// Supabase 기반 데이터 서비스
// 전역 함수 사용 (window.isSupabaseConfigured, window.getSupabaseClient)

import * as Supabase from '../supabase.js';

export class SupabaseStorageService {
    constructor() {
        this.currentRevisionId = null;
    }

    // 개정(revision) 관련 메서드
    async createRevision(name, description) {
        if (!Supabase.isSupabaseConfigured()) return null;

        // 현재 사용자 ID 확인
        const currentUser = await Supabase.supabaseAuth.getCurrentUser();
        if (!currentUser) { // Use the imported supabaseAuth
            console.error('로그인된 사용자가 없습니다.');
            return null;
        }

        const supabase = Supabase.getSupabaseClient();
        const { data, error } = await supabase
            .from('revisions')
            .insert({
                name,
                description,
                user_id: currentUser.id
            })
            .select()
            .single();

        if (error) {
            console.error('개정 생성 실패:', error);
            return null;
        }

        return data;
    }

    async loadRevisions() {
        if (!Supabase.isSupabaseConfigured()) return [];

        // 현재 사용자 ID 확인
        const currentUser = await Supabase.supabaseAuth.getCurrentUser();
        if (!currentUser) { // Use the imported supabaseAuth
            console.error('로그인된 사용자가 없습니다.');
            return [];
        }

        const supabase = Supabase.getSupabaseClient();
        const { data, error } = await supabase
            .from('revisions')
            .select('*')
            .eq('user_id', currentUser.id)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('개정 목록 로드 실패:', error);
            return [];
        }

        return data || [];
    }

    async setActiveRevision(revisionId) {
        if (!Supabase.isSupabaseConfigured()) return false;

        const supabase = Supabase.getSupabaseClient();
        // 모든 개정 비활성화
        await supabase
            .from('revisions')
            .update({ is_active: false })
            .neq('id', revisionId);

        // 선택한 개정 활성화
        const { error } = await supabase
            .from('revisions')
            .update({ is_active: true })
            .eq('id', revisionId);

        if (error) {
            console.error('개정 활성화 실패:', error);
            return false;
        }

        this.currentRevisionId = revisionId;
        return true;
    }

    async getActiveRevision() {
        if (!Supabase.isSupabaseConfigured()) return null;

        // 현재 사용자 ID 확인
        const currentUser = await Supabase.supabaseAuth.getCurrentUser();
        if (!currentUser) { // Use the imported supabaseAuth
            console.error('로그인된 사용자가 없습니다.');
            return null;
        }

        const supabase = Supabase.getSupabaseClient();
        const { data, error } = await supabase
            .from('revisions')
            .select('*')
            .eq('is_active', true)
            .eq('user_id', currentUser.id)
            .maybeSingle();

        if (error) {
            console.error('활성 개정 로드 실패:', error);
            return null;
        }

        this.currentRevisionId = data?.id;
        return data;
    }

    async getCatalogMigrationState() {
        if (!Supabase.isSupabaseConfigured()) return null;
        const currentUser = await Supabase.supabaseAuth.getCurrentUser();
        if (!currentUser) return null;

        const { data, error } = await Supabase.getSupabaseClient()
            .from('shared_catalog_migration_state')
            .select('revision_id, schedule_count, migrated_at')
            .eq('user_id', currentUser.id)
            .maybeSingle();

        if (error) {
            console.error('공용 카탈로그 마이그레이션 상태 조회 실패:', error);
            return null;
        }
        return data || null;
    }

    // 스케줄 관련 메서드
    async saveSchedule(date, data) {
        if (!Supabase.isSupabaseConfigured()) return false;

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) {
            console.error('활성 개정이 없습니다.');
            return false;
        }

        const timestamp = new Date().toISOString();
        const syncPayload = {
            ...(data || {}),
            device_id: globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id') || null,
            deviceId: globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id') || null,
            updated_at: timestamp,
            updatedAt: timestamp
        };

        const supabase = Supabase.getSupabaseClient();
        const { error } = await supabase
            .from('schedules')
            .upsert({
                revision_id: revisionId,
                date,
                data: syncPayload,
                updated_at: syncPayload.updated_at
            }, {
                onConflict: 'revision_id,date'
            });

        if (error) {
            console.error('스케줄 저장 실패:', error);
            return false;
        }

        return true;
    }

    async loadScheduleForDate(date) {
        if (!Supabase.isSupabaseConfigured()) return null;

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return null;

        const supabase = Supabase.getSupabaseClient();
        const { data, error } = await supabase
            .from('schedules')
            .select('data')
            .eq('revision_id', revisionId)
            .eq('date', date)
            .maybeSingle();

        if (error) {
            console.error('스케줄 로드 실패:', error);
            return null;
        }

        return data?.data;
    }

    async getSavedScheduleDates() {
        if (!Supabase.isSupabaseConfigured()) return [];

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return [];

        const supabase = Supabase.getSupabaseClient();
        const { data, error } = await supabase
            .from('schedules')
            .select('date')
            .eq('revision_id', revisionId)
            .order('date', { ascending: false });

        if (error) {
            console.error('저장된 날짜 로드 실패:', error);
            return [];
        }

        return data?.map(s => s.date) || [];
    }

    async deleteSchedule(date) {
        if (!Supabase.isSupabaseConfigured()) return false;

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return false;

        const supabase = Supabase.getSupabaseClient();
        const { error } = await supabase
            .from('schedules')
            .delete()
            .eq('revision_id', revisionId)
            .eq('date', date);

        if (error) {
            console.error('스케줄 삭제 실패:', error);
            return false;
        }

        return true;
    }

    _stableStringify(value) {
        if (Array.isArray(value)) {
            return `[${value.map(item => this._stableStringify(item)).join(',')}]`;
        }
        if (value && typeof value === 'object') {
            return `{${Object.keys(value).sort().map(key =>
                `${JSON.stringify(key)}:${this._stableStringify(value[key])}`
            ).join(',')}}`;
        }
        return JSON.stringify(value);
    }

    async _loadCatalog(entityType, legacyTable) {
        if (!Supabase.isSupabaseConfigured()) return null;

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return null;

        const supabase = Supabase.getSupabaseClient();
        const { data: legacyResult, error: legacyError } = await supabase
            .from(legacyTable)
            .select('data')
            .eq('revision_id', revisionId)
            .maybeSingle();

        if (legacyError) {
            console.error(`${entityType} 개인 데이터 로드 실패:`, legacyError);
            return null;
        }

        const privateItems = Array.isArray(legacyResult?.data) ? legacyResult.data : [];
        const currentUser = await Supabase.supabaseAuth.getCurrentUser();
        if (!currentUser) return privateItems;

        const [sharedResult, overridesResult, hiddenResult] = await Promise.all([
            supabase
                .from('shared_catalog_entries')
                .select('id, data')
                .eq('entity_type', entityType)
                .order('id', { ascending: true }),
            supabase
                .from('shared_catalog_user_overrides')
                .select('item_id, data')
                .eq('user_id', currentUser.id)
                .eq('entity_type', entityType),
            supabase
                .from('shared_catalog_user_hidden')
                .select('item_id')
                .eq('user_id', currentUser.id)
                .eq('entity_type', entityType)
        ]);

        if (sharedResult.error || overridesResult.error || hiddenResult.error) {
            console.error(`${entityType} 공용 데이터 로드 실패:`, sharedResult.error || overridesResult.error || hiddenResult.error);
            return null;
        }

        const sharedItems = sharedResult.data || [];
        const sharedIds = new Set(sharedItems.map(item => Number(item.id)));
        const overrides = new Map((overridesResult.data || []).map(item => [Number(item.item_id), item.data]));
        const hiddenIds = new Set((hiddenResult.data || []).map(item => Number(item.item_id)));
        const effectiveItems = privateItems.filter(item => !sharedIds.has(Number(item.id)));

        for (const sharedItem of sharedItems) {
            const id = Number(sharedItem.id);
            if (hiddenIds.has(id)) continue;
            const item = overrides.get(id) || sharedItem.data;
            effectiveItems.push({ ...item, id });
        }

        return effectiveItems;
    }

    async _saveCatalog(entityType, legacyTable, items) {
        if (!Supabase.isSupabaseConfigured()) return false;
        if (!Array.isArray(items)) {
            console.error(`${entityType} 저장 실패: 배열 형식이 아닙니다.`);
            return false;
        }

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        const currentUser = await Supabase.supabaseAuth.getCurrentUser();
        if (!revisionId || !currentUser) return false;

        const supabase = Supabase.getSupabaseClient();
        const { data: sharedItems, error: sharedError } = await supabase
            .from('shared_catalog_entries')
            .select('id, data')
            .eq('entity_type', entityType);

        if (sharedError) {
            console.error(`${entityType} 공용 데이터 조회 실패:`, sharedError);
            return false;
        }

        const sharedIds = new Set((sharedItems || []).map(item => Number(item.id)));
        const localSharedItems = new Map(
            items.filter(item => sharedIds.has(Number(item.id))).map(item => [Number(item.id), item])
        );
        const baseItems = new Map((sharedItems || []).map(item => [Number(item.id), item.data]));
        const overrides = [];
        const hiddenIds = [];

        for (const [id, baseItem] of baseItems) {
            const localItem = localSharedItems.get(id);
            if (!localItem) {
                hiddenIds.push(id);
                continue;
            }

            const normalizedItem = { ...localItem, id };
            const normalizedBase = { ...baseItem, id };
            if (this._stableStringify(normalizedItem) !== this._stableStringify(normalizedBase)) {
                overrides.push({ item_id: id, data: normalizedItem });
            }
        }

        const privateItems = items.filter(item => !sharedIds.has(Number(item.id)));
        const { error } = await supabase.rpc('save_user_catalog_state', {
            p_entity_type: entityType,
            p_revision_id: revisionId,
            p_private_items: privateItems,
            p_overrides: overrides,
            p_hidden_ids: hiddenIds
        });

        if (error) {
            console.error(`${entityType} 개인 데이터 저장 실패:`, error);
            return false;
        }
        return true;
    }

    async createSharedCatalogEntry(entityType, item, allowSimilar = false) {
        if (!Supabase.isSupabaseConfigured()) {
            throw new Error('Supabase가 설정되어 있지 않습니다.');
        }

        const currentUser = await Supabase.supabaseAuth.getCurrentUser();
        if (!currentUser) {
            throw new Error('공용 항목을 추가하려면 로그인해야 합니다.');
        }

        const { data, error } = await Supabase.getSupabaseClient().rpc('create_shared_catalog_entry', {
            p_entity_type: entityType,
            p_data: item,
            p_allow_similar: allowSimilar
        });

        if (error) {
            console.error(`${entityType} 공용 항목 등록 실패:`, error);
            throw error;
        }
        return data;
    }

    // 대리점 관련 메서드
    async saveAgencies(agencies) {
        return this._saveCatalog('agency', 'agencies', agencies);
    }

    async loadAgencies() {
        return this._loadCatalog('agency', 'agencies');
    }

    // 코스 관련 메서드
    async saveCourses(courses) {
        return this._saveCatalog('course', 'courses', courses);
    }

    async loadCourses() {
        return this._loadCatalog('course', 'courses');
    }

    // 기사 관련 메서드
    async saveDrivers(drivers) {
        if (!Supabase.isSupabaseConfigured()) return false;

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return false;

        const supabase = Supabase.getSupabaseClient();
        const { error } = await supabase
            .from('drivers')
            .upsert({
                revision_id: revisionId,
                data: drivers
            }, {
                onConflict: 'revision_id'
            });

        if (error) {
            console.error('기사 저장 실패:', error);
            return false;
        }

        return true;
    }

    async loadDrivers() {
        if (!Supabase.isSupabaseConfigured()) return [];

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return [];

        const supabase = Supabase.getSupabaseClient();
        const { data, error } = await supabase
            .from('drivers')
            .select('data')
            .eq('revision_id', revisionId)
            .single();

        if (error) {
            if (error.code === 'PGRST116') return [];
            console.error('기사 로드 실패:', error);
            return [];
        }

        return data?.data || [];
    }

    // 차계부 관련 메서드
    async saveVehicleLog(logData) {
        if (!Supabase.isSupabaseConfigured()) return false;

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return false;

        const timestamp = new Date().toISOString();
        const syncPayload = {
            ...(logData || {}),
            device_id: globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id') || null,
            deviceId: globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id') || null,
            updated_at: timestamp,
            updatedAt: timestamp
        };

        const supabase = Supabase.getSupabaseClient();
        const { error } = await supabase
            .from('vehicle_logs')
            .upsert({
                revision_id: revisionId,
                data: syncPayload,
                updated_at: syncPayload.updated_at
            }, {
                onConflict: 'revision_id'
            });

        if (error) {
            console.error('차계부 저장 실패:', error);
            return false;
        }

        return true;
    }

    async loadVehicleLog() {
        if (!Supabase.isSupabaseConfigured()) return null;

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return null;

        const supabase = Supabase.getSupabaseClient();
        const { data, error } = await supabase
            .from('vehicle_logs')
            .select('data')
            .eq('revision_id', revisionId)
            .single();

        if (error) {
            if (error.code === 'PGRST116') return null;
            console.error('차계부 로드 실패:', error);
            return null;
        }

        return data?.data;
    }

    // 설정 관련 메서드
    getDeviceScopedSettingsKey(key = 'app_settings') {
        const deviceId = globalThis.__logisticsDeviceId || localStorage.getItem('logistics_device_id') || 'default-device';
        return key === 'app_settings' ? `app_settings_${deviceId}` : `${key}_${deviceId}`;
    }

    async saveSettings(key, value) {
        if (!Supabase.isSupabaseConfigured()) return false;

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return false;

        const resolvedKey = key === 'app_settings' ? this.getDeviceScopedSettingsKey() : key;
        const supabase = Supabase.getSupabaseClient();
        const { error } = await supabase
            .from('settings')
            .upsert({
                revision_id: revisionId,
                key: resolvedKey,
                value
            }, {
                onConflict: 'revision_id,key'
            });

        if (error) {
            console.error('설정 저장 실패:', error);
            return false;
        }

        return true;
    }

    async loadSettings(key, defaultValue = null) {
        if (!Supabase.isSupabaseConfigured()) return defaultValue;

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return defaultValue;

        const resolvedKey = key === 'app_settings' ? this.getDeviceScopedSettingsKey() : key;
        const supabase = Supabase.getSupabaseClient();
        const { data, error } = await supabase
            .from('settings')
            .select('value')
            .eq('revision_id', revisionId)
            .eq('key', resolvedKey)
            .maybeSingle();

        if (error) {
            if (error.code === 'PGRST116') {
                const legacyResult = await supabase
                    .from('settings')
                    .select('value')
                    .eq('revision_id', revisionId)
                    .eq('key', 'app_settings')
                    .maybeSingle();
                return legacyResult.data?.value ?? defaultValue;
            }
            console.error('설정 로드 실패:', error);
            return defaultValue;
        }

        return data?.value ?? defaultValue;
    }

    // 실시간 동기화 구독
    async subscribeToTable(tableName, callback) {
        if (!Supabase.isSupabaseConfigured()) return null;

        const activeRevision = await this.getActiveRevision();
        const revisionId = activeRevision?.id;
        if (!revisionId) return null;

        const supabase = Supabase.getSupabaseClient();
        const subscription = supabase // Use the imported supabaseClient
            .channel(`${tableName}_changes`)
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: tableName,
                    filter: `revision_id=eq.${revisionId}`
                },
                (payload) => callback(payload)
            )
            .subscribe();

        return subscription;
    }

    // 구독 해제
    unsubscribe(subscription) {
        if (subscription) { // Use the imported supabaseClient
            Supabase.getSupabaseClient().removeChannel(subscription); // Use the imported getSupabaseClient
        }
    }

    // 헬퍼 메서드
    async getActiveRevisionId() {
        if (this.currentRevisionId) return this.currentRevisionId;

        const activeRevision = await this.getActiveRevision();
        return activeRevision?.id;
    }

    /**
     * app_settings 내의 특정 설정만 업데이트합니다.
     * 기존 설정을 불러와 부분적으로 병합한 후 다시 저장합니다.
     * @param {object} partialSettings 업데이트할 설정 객체 (예: { messageFontSize: 120 })
     * @returns {Promise<boolean>} 성공 여부
     */
    async updateAppSettings(partialSettings) {
        if (!Supabase.isSupabaseConfigured()) return false;

        const revisionId = this.currentRevisionId || await this.getActiveRevisionId();
        if (!revisionId) return false;

        const resolvedKey = this.getDeviceScopedSettingsKey();
        const supabase = Supabase.getSupabaseClient();

        const { data: existingSettingsData, error: loadError } = await supabase
            .from('settings')
            .select('value')
            .eq('revision_id', revisionId)
            .eq('key', resolvedKey)
            .maybeSingle();

        if (loadError && loadError.code !== 'PGRST116') {
            console.error('기존 디바이스 설정 로드 실패:', loadError);
            return false;
        }

        const legacySettingsResult = !existingSettingsData ? await supabase
            .from('settings')
            .select('value')
            .eq('revision_id', revisionId)
            .eq('key', 'app_settings')
            .maybeSingle() : { data: null };

        const currentSettings = existingSettingsData?.value || legacySettingsResult.data?.value || {};
        const newSettings = { ...currentSettings, ...partialSettings };

        return this.saveSettings('app_settings', newSettings);
    }
}
