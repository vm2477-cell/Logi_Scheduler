var Xt=Object.defineProperty;var Be=o=>{throw TypeError(o)};var Zt=(o,e,t)=>e in o?Xt(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var Pe=(o,e,t)=>Zt(o,typeof e!="symbol"?e+"":e,t),ea=(o,e,t)=>e.has(o)||Be("Cannot "+t);var O=(o,e,t)=>e.has(o)?Be("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(o):e.set(o,t);var c=(o,e,t)=>(ea(o,e,"access private method"),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Me="https://ikdmdtwvssjxuobfajjg.supabase.co",De="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrZG1kdHd2c3NqeHVvYmZhampnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3NDAwMjEsImV4cCI6MjEwMTMxNjAyMX0.3wkfe4gUwVByBHJb8gTmAFQJqzwsFXORJHcrvd5TigE",ta="AQ.Ab8RN6IytZhfgpTZdHv4WlOhnztS46VAd7uRy19gvHYXqXy_4g",aa="1CCA76EB-0448-3464-93F6-EBBCF3DACD9F";let T=null;function sa(o=Me,e=De){if(!o||!e||o==="YOUR_SUPABASE_URL"||e==="YOUR_SUPABASE_ANON_KEY"||o===""||e==="")return console.warn("Supabase: URL 또는 API 키가 설정되지 않았습니다. 로컬 스토리지 모드로 작동합니다."),!1;if(T)return console.log("Supabase 클라이언트가 이미 초기화되어 있습니다."),!0;try{return typeof window.supabase<"u"?(T=window.supabase.createClient(o,e),console.log("Supabase 클라이언트 초기화 완료"),!0):(console.error("Supabase 라이브러리가 로드되지 않았습니다."),!1)}catch(t){return console.error("Supabase 초기화 실패:",t),!1}}function C(){return T!==null}function M(){return T}const H={async signIn(o,e){if(!T)return console.error("Supabase 클라이언트가 초기화되지 않았습니다."),{error:"Supabase 클라이언트가 초기화되지 않았습니다."};try{const{data:t,error:a}=await T.auth.signInWithPassword({email:o,password:e});return a?(console.error("로그인 실패:",a),{error:a.message}):(console.log("로그인 성공:",t.user),{data:t,error:null})}catch(t){return console.error("로그인 오류:",t),{error:t.message}}},async signUp(o,e){if(!T)return console.error("Supabase 클라이언트가 초기화되지 않았습니다."),{error:"Supabase 클라이언트가 초기화되지 않았습니다."};try{const{data:t,error:a}=await T.auth.signUp({email:o,password:e});return a?(console.error("회원가입 실패:",a),{error:a.message}):(console.log("회원가입 성공:",t.user),{data:t,error:null})}catch(t){return console.error("회원가입 오류:",t),{error:t.message}}},async signOut(){if(!T)return console.error("Supabase 클라이언트가 초기화되지 않았습니다."),{error:"Supabase 클라이언트가 초기화되지 않았습니다."};try{const{error:o}=await T.auth.signOut();return o?(console.error("로그아웃 실패:",o),{error:o.message}):(console.log("로그아웃 성공"),{error:null})}catch(o){return console.error("로그아웃 오류:",o),{error:o.message}}},async getCurrentUser(){if(!T)return null;try{const{data:{user:o}}=await T.auth.getUser();return o}catch(o){return console.error("사용자 정보 가져오기 실패:",o),null}},async getSession(){if(!T)return null;try{const{data:{session:o}}=await T.auth.getSession();return o}catch(o){return console.error("세션 정보 가져오기 실패:",o),null}},onAuthStateChange(o){if(!T)return()=>{};const{data:{subscription:e}}=T.auth.onAuthStateChange((t,a)=>{o(t,a)});return e}},ra="modulepreload",ia=function(o){return"/"+o},Fe={},oa=function(e,t,a){let s=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),n=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute("nonce"));s=Promise.allSettled(t.map(l=>{if(l=ia(l),l in Fe)return;Fe[l]=!0;const d=l.endsWith(".css"),m=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${m}`))return;const y=document.createElement("link");if(y.rel=d?"stylesheet":ra,d||(y.as="script"),y.crossOrigin="",y.href=l,n&&y.setAttribute("nonce",n),document.head.appendChild(y),d)return new Promise((h,w)=>{y.addEventListener("load",h),y.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(i){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=i,window.dispatchEvent(n),!n.defaultPrevented)throw i}return s.then(i=>{for(const n of i||[])n.status==="rejected"&&r(n.reason);return e().catch(r)})},na="7.7.13",ue={CURRENT:{version:na,buildNumber:new Date().toISOString().slice(0,10).replace(/-/g,"")+"-01"},UPDATE:{updateUrl:"./release-notes.json"}};class da{constructor(){this.currentVersion=ue.CURRENT.version,this.buildNumber=ue.CURRENT.buildNumber,this.versionHistory=[],this.releaseNotes=[],this.updateCheckInterval=null,this.updateCheckUrl=ue.UPDATE.updateUrl}getCurrentVersion(){return{version:this.currentVersion,buildNumber:this.buildNumber,fullVersion:`${this.currentVersion}+${this.buildNumber}`,timestamp:new Date().toISOString()}}compareVersions(e,t){const a=e.split(".").map(Number),s=t.split(".").map(Number);for(let r=0;r<Math.max(a.length,s.length);r++){const i=a[r]||0,n=s[r]||0;if(i>n)return 1;if(i<n)return-1}return 0}async checkForUpdates(){try{const e=await fetch(this.updateCheckUrl+"?t="+Date.now());if(!e.ok)throw new Error(`HTTP ${e.status}`);const t=await e.json();if(!t||!Array.isArray(t)||t.length===0)return{hasUpdate:!1,message:"릴리즈 정보를 찾을 수 없습니다."};this.releaseNotes=t;const a=t[0],s=a.version,r=this.compareVersions(s,this.currentVersion);return{hasUpdate:r>0,currentVersion:this.currentVersion,latestVersion:s,comparison:r,latestRelease:a,allReleases:t}}catch(e){return console.error("업데이트 확인 실패:",e),{hasUpdate:!1,error:e.message,message:"업데이트 확인 중 오류가 발생했습니다."}}}saveVersionHistory(e){const t=this.getVersionHistory();t.unshift({...e,installedAt:new Date().toISOString()}),t.length>10&&t.splice(10),localStorage.setItem("app_version_history",JSON.stringify(t)),this.versionHistory=t}getVersionHistory(){try{const e=localStorage.getItem("app_version_history");return e?JSON.parse(e):[]}catch(e){return console.error("버전 히스토리 로드 실패:",e),[]}}startAutoUpdateCheck(){{console.log("자동 업데이트 체크가 설정에서 비활성화되었습니다.");return}}stopAutoUpdateCheck(){this.updateCheckInterval&&(clearInterval(this.updateCheckInterval),this.updateCheckInterval=null,console.log("자동 업데이트 체크 중지"))}notifyUpdateAvailable(e){const t=`새 버전 ${e.latestVersion}이(가) 있습니다!`,a=new CustomEvent("updateAvailable",{detail:{message:t,updateInfo:e}});window.dispatchEvent(a)}showUpdateModal(e){var h;if(document.querySelector(".update-modal"))return;const t=document.createElement("div");t.className="update-modal fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4";const a=document.createElement("div");a.className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-md w-full";const s=document.createElement("h2");s.className="text-xl font-bold mb-4 text-gray-900 dark:text-white",s.textContent="새로운 업데이트",a.appendChild(s);const r=document.createElement("div");r.className="mb-6";const i=document.createElement("p");i.className="text-gray-600 dark:text-gray-300 mb-2",i.innerHTML=`현재 버전: <span class="font-semibold">${e.currentVersion}</span>`,r.appendChild(i);const n=document.createElement("p");n.className="text-gray-600 dark:text-gray-300 mb-2",n.innerHTML=`새 버전: <span class="font-semibold text-green-600 dark:text-green-400">${e.latestVersion}</span>`,r.appendChild(n);const l=(h=e.latestRelease)==null?void 0:h.changes;if(l&&Array.isArray(l)&&l.length>0){const w=document.createElement("div");w.className="mt-4 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg max-h-40 overflow-y-auto";const x=document.createElement("h3");x.className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2",x.textContent="주요 변경사항:",w.appendChild(x);const u=document.createElement("ul");u.className="list-disc list-inside space-y-1",l.forEach(p=>{const v=document.createElement("li");v.className="text-sm text-gray-700 dark:text-gray-300",v.textContent=p,u.appendChild(v)}),w.appendChild(u),r.appendChild(w)}a.appendChild(r);const d=document.createElement("div");d.className="flex justify-end space-x-3";const m=document.createElement("button");m.className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-600 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500",m.textContent="나중에",m.addEventListener("click",()=>t.remove()),d.appendChild(m);const y=document.createElement("button");y.className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500",y.textContent="지금 업데이트",y.addEventListener("click",()=>{y.textContent="업데이트 중...",y.disabled=!0,window.location.reload()}),d.appendChild(y),a.appendChild(d),t.appendChild(a),document.body.appendChild(t)}async init(){this.versionHistory=this.getVersionHistory();try{const e=await this.checkForUpdates(),t=this.getCurrentVersion(),a=this.versionHistory[0];return(!a||a.version!==this.currentVersion)&&(this.saveVersionHistory(t),console.log(`버전 업데이트됨: ${(a==null?void 0:a.version)||"이전 버전"} → ${this.currentVersion}`)),this.startAutoUpdateCheck(),e.hasUpdate&&console.log("새 버전 사용 가능:",e.latestVersion),e}catch(e){return console.error("VersionManager 초기화 실패:",e),{hasUpdate:!1,error:e.message}}}cleanup(){this.stopAutoUpdateCheck()}}const he=new da;window.addEventListener("beforeunload",()=>{he.cleanup()});const te=["엔진오일","타이어","브레이크액","배터리","에어컨 필터","부동액","미션오일","데프 오일"],je={appVersion:null,viewMode:"schedule",theme:"light",activeTab:"agencies",selectedDate:"",isOnline:navigator.onLine,editableStops:[],lastSaved:null,isEditingLocked:!1,isCompleted:!1,isEditingUnlocked:!1,departureTimesByCourse:{},driverName:"",additionalMessagesByCourse:{},courseNotesByCourse:{},selectedMessageCourseId:null,messagePreviewFilterCourseId:null,showMessageArrivalTime:!0,messageFontSize:100,columnWidths:{group:40,agency:200,travelTime:80,arrivalTime:80,workTime:80,departureTime:80,priority:40,actions:120},courseCompletionStatus:{},isCourseManagerOpen:!1,courseManagerSearchQuery:"",selectedCourseOrder:[],agencyCourseSearchQuery:"",agencySettingsSearchQuery:"",agencySelectorSearchQuery:"",courseSettingsSearchQuery:"",agencyEditModalSearchQuery:"",isAgencyCourseFilterOpen:!1,agencyCourseFilterSearchQuery:"",agencySettingsCourseFilterId:"all",globalFontSize:100,supabaseUrl:Me,supabaseAnonKey:De,isSupabaseEnabled:!1,syncInProgress:!1,lastAppliedRemoteUpdateAt:null,deviceId:null,draggedStopId:null,selectedStopsForGrouping:new Set,isResizing:!1,resizingStartX:0,resizingInitialWidth:0,resizingColumn:null,showConfirmationModal:!1,showDeleteAgencyModal:!1,showDeleteCourseModal:!1,showDeleteDriverModal:!1,showLoadScheduleModal:!1,showSendSmsConfirmationModal:!1,showApplyCameraDataModal:!1,showDirectionsModal:!1,showCompleteScheduleModal:!1,showMemoModal:!1,showAddAgencyModal:!1,showDeleteHistoryModal:!1,showReleaseNotesModal:!1,showImageViewerModal:!1,showRestoreModal:!1,showSendDepartureSmsModal:!1,showAgencySmsTimeModal:!1,showAgencyEditModal:!1,showGroupModal:!1,showAdminPasswordModal:!1,showAuthModal:!1,showHardReloadModal:!1,directionsInfo:null,agencyToDelete:null,courseToDelete:null,driverToDelete:null,agencyToEdit:null,isGpsAutoRecordEnabled:!1,isAutoSmsOnDepartureEnabled:!1,isAutoNavigationOnDepartureEnabled:!1,dateToLoad:null,fileToRestore:null,cameraDataToApply:null,memoModalData:null,historyDateToDelete:null,departureSmsData:null,departureSmsMessage:null,agencySmsData:null,correctionData:null,imageViewerSrc:null,notification:null,notificationTimer:null,currentUser:null,activeCorrectionCourseId:null,correctionStatesByCourse:{},gpsWatcherId:null,wakeLockSentinel:null,geofenceStatus:{},lastActionTime:{},agencies:[],courses:[],drivers:[],editingAgencyId:null,editingAgencyData:null,editingCourseId:null,editingCourseData:null,editingDriverId:null,editingDriverData:null,editingMileageId:null,editingMileageData:null,editingMaintenanceId:null,editingMaintenanceData:null,travelTimes:{},agencySort:{key:"name",order:"asc"},courseSort:{key:"name",order:"asc"},analysisDirHandle:null,analysisDirPath:"",preferredNavApp:"",googleMapsApiKey:ta,vworldApiKey:aa,historySchedules:[],historySearchQuery:"",historySelectedMonth:`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,"0")}`,pendingCorrectionDates:new Set,vehicleLog:{mileage:[],maintenance:[],settings:{maintenanceIntervals:{엔진오일:{km:1e4,months:12},타이어:{km:5e4,months:36},브레이크액:{km:4e4,months:24},"에어컨 필터":{km:15e3,months:6},부동액:{km:1e5,months:24},미션오일:{km:8e4,months:48},"데프 오일":{km:1e5,months:48}},customCategories:[]}},selectedMaintenanceFilter:"",selectedVehicleLogMonth:`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,"0")}`,vehicleLogSelectedYear:new Date().getFullYear(),vehicleLogFilterMode:"month",showVehicleLogMonthFilterModal:!1,showVehicleLogMonthPickerModal:!1,showVehicleLogYearPickerModal:!1,isMaintenanceIntervalsCollapsed:!1,maintenanceCategories:[...te,"기타"],cache:{agenciesMap:new Map,coursesMap:new Map},isMobile:!1,autoSaveTimer:null,autoRenderTimer:null,autoSaveSessionTimer:null,_lastSavedEditableStopsSnapshot:null,isAutoBackupEnabled:!1,autoBackupTrigger:"daily",lastAutoBackupDate:null,autoBackupTimer:null,isAdminMode:!1,adminModeClickCount:0,adminModeClickTimeout:null,_maintenanceAlertsShown:!1},fa=Object.freeze(Object.defineProperty({__proto__:null,AppState:je,DEFAULT_MAINTENANCE_CATEGORIES:te},Symbol.toStringTag,{value:"Module"}));class ae{constructor(){this.currentRevisionId=null}async createRevision(e,t){if(!C())return null;const a=await H.getCurrentUser();if(!a)return console.error("로그인된 사용자가 없습니다."),null;const s=M(),{data:r,error:i}=await s.from("revisions").insert({name:e,description:t,user_id:a.id}).select().single();return i?(console.error("개정 생성 실패:",i),null):r}async loadRevisions(){if(!C())return[];const e=await H.getCurrentUser();if(!e)return console.error("로그인된 사용자가 없습니다."),[];const t=M(),{data:a,error:s}=await t.from("revisions").select("*").eq("user_id",e.id).order("created_at",{ascending:!1});return s?(console.error("개정 목록 로드 실패:",s),[]):a||[]}async setActiveRevision(e){if(!C())return!1;const t=M();await t.from("revisions").update({is_active:!1}).neq("id",e);const{error:a}=await t.from("revisions").update({is_active:!0}).eq("id",e);return a?(console.error("개정 활성화 실패:",a),!1):(this.currentRevisionId=e,!0)}async getActiveRevision(){if(!C())return null;const e=await H.getCurrentUser();if(!e)return console.error("로그인된 사용자가 없습니다."),null;const t=M(),{data:a,error:s}=await t.from("revisions").select("*").eq("is_active",!0).eq("user_id",e.id).maybeSingle();return s?(console.error("활성 개정 로드 실패:",s),null):(this.currentRevisionId=a==null?void 0:a.id,a)}async getCatalogMigrationState(){if(!C())return null;const e=await H.getCurrentUser();if(!e)return null;const{data:t,error:a}=await M().from("shared_catalog_migration_state").select("revision_id, schedule_count, migrated_at").eq("user_id",e.id).maybeSingle();return a?(console.error("공용 카탈로그 마이그레이션 상태 조회 실패:",a),null):t||null}async saveSchedule(e,t){if(!C())return!1;const a=this.currentRevisionId||await this.getActiveRevisionId();if(!a)return console.error("활성 개정이 없습니다."),!1;const s=new Date().toISOString(),r={...t||{},device_id:globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id")||null,deviceId:globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id")||null,updated_at:s,updatedAt:s},i=M(),{error:n}=await i.from("schedules").upsert({revision_id:a,date:e,data:r,updated_at:r.updated_at},{onConflict:"revision_id,date"});return n?(console.error("스케줄 저장 실패:",n),!1):!0}async loadScheduleForDate(e){if(!C())return null;const t=this.currentRevisionId||await this.getActiveRevisionId();if(!t)return null;const a=M(),{data:s,error:r}=await a.from("schedules").select("data").eq("revision_id",t).eq("date",e).maybeSingle();return r?(console.error("스케줄 로드 실패:",r),null):s==null?void 0:s.data}async getSavedScheduleDates(){if(!C())return[];const e=this.currentRevisionId||await this.getActiveRevisionId();if(!e)return[];const t=M(),{data:a,error:s}=await t.from("schedules").select("date").eq("revision_id",e).order("date",{ascending:!1});return s?(console.error("저장된 날짜 로드 실패:",s),[]):(a==null?void 0:a.map(r=>r.date))||[]}async deleteSchedule(e){if(!C())return!1;const t=this.currentRevisionId||await this.getActiveRevisionId();if(!t)return!1;const a=M(),{error:s}=await a.from("schedules").delete().eq("revision_id",t).eq("date",e);return s?(console.error("스케줄 삭제 실패:",s),!1):!0}_stableStringify(e){return Array.isArray(e)?`[${e.map(t=>this._stableStringify(t)).join(",")}]`:e&&typeof e=="object"?`{${Object.keys(e).sort().map(t=>`${JSON.stringify(t)}:${this._stableStringify(e[t])}`).join(",")}}`:JSON.stringify(e)}async _loadCatalog(e,t){if(!C())return null;const a=this.currentRevisionId||await this.getActiveRevisionId();if(!a)return null;const s=M(),{data:r,error:i}=await s.from(t).select("data").eq("revision_id",a).maybeSingle();if(i)return console.error(`${e} 개인 데이터 로드 실패:`,i),null;const n=Array.isArray(r==null?void 0:r.data)?r.data:[],l=await H.getCurrentUser();if(!l)return n;const[d,m,y]=await Promise.all([s.from("shared_catalog_entries").select("id, data").eq("entity_type",e).order("id",{ascending:!0}),s.from("shared_catalog_user_overrides").select("item_id, data").eq("user_id",l.id).eq("entity_type",e),s.from("shared_catalog_user_hidden").select("item_id").eq("user_id",l.id).eq("entity_type",e)]);if(d.error||m.error||y.error)return console.error(`${e} 공용 데이터 로드 실패:`,d.error||m.error||y.error),null;const h=d.data||[],w=new Set(h.map(v=>Number(v.id))),x=new Map((m.data||[]).map(v=>[Number(v.item_id),v.data])),u=new Set((y.data||[]).map(v=>Number(v.item_id))),p=n.filter(v=>!w.has(Number(v.id)));for(const v of h){const k=Number(v.id);if(u.has(k))continue;const S=x.get(k)||v.data;p.push({...S,id:k})}return p}async _saveCatalog(e,t,a){if(!C())return!1;if(!Array.isArray(a))return console.error(`${e} 저장 실패: 배열 형식이 아닙니다.`),!1;const s=this.currentRevisionId||await this.getActiveRevisionId(),r=await H.getCurrentUser();if(!s||!r)return!1;const i=M(),{data:n,error:l}=await i.from("shared_catalog_entries").select("id, data").eq("entity_type",e);if(l)return console.error(`${e} 공용 데이터 조회 실패:`,l),!1;const d=new Set((n||[]).map(p=>Number(p.id))),m=new Map(a.filter(p=>d.has(Number(p.id))).map(p=>[Number(p.id),p])),y=new Map((n||[]).map(p=>[Number(p.id),p.data])),h=[],w=[];for(const[p,v]of y){const k=m.get(p);if(!k){w.push(p);continue}const S={...k,id:p},I={...v,id:p};this._stableStringify(S)!==this._stableStringify(I)&&h.push({item_id:p,data:S})}const x=a.filter(p=>!d.has(Number(p.id))),{error:u}=await i.rpc("save_user_catalog_state",{p_entity_type:e,p_revision_id:s,p_private_items:x,p_overrides:h,p_hidden_ids:w});return u?(console.error(`${e} 개인 데이터 저장 실패:`,u),!1):!0}async createSharedCatalogEntry(e,t,a=!1){if(!C())throw new Error("Supabase가 설정되어 있지 않습니다.");if(!await H.getCurrentUser())throw new Error("공용 항목을 추가하려면 로그인해야 합니다.");const{data:r,error:i}=await M().rpc("create_shared_catalog_entry",{p_entity_type:e,p_data:t,p_allow_similar:a});if(i)throw console.error(`${e} 공용 항목 등록 실패:`,i),i;return r}async saveAgencies(e){return this._saveCatalog("agency","agencies",e)}async loadAgencies(){return this._loadCatalog("agency","agencies")}async saveCourses(e){return this._saveCatalog("course","courses",e)}async loadCourses(){return this._loadCatalog("course","courses")}async saveDrivers(e){if(!C())return!1;const t=this.currentRevisionId||await this.getActiveRevisionId();if(!t)return!1;const a=M(),{error:s}=await a.from("drivers").upsert({revision_id:t,data:e},{onConflict:"revision_id"});return s?(console.error("기사 저장 실패:",s),!1):!0}async loadDrivers(){if(!C())return[];const e=this.currentRevisionId||await this.getActiveRevisionId();if(!e)return[];const t=M(),{data:a,error:s}=await t.from("drivers").select("data").eq("revision_id",e).single();return s?s.code==="PGRST116"?[]:(console.error("기사 로드 실패:",s),[]):(a==null?void 0:a.data)||[]}async saveVehicleLog(e){if(!C())return!1;const t=this.currentRevisionId||await this.getActiveRevisionId();if(!t)return!1;const a=new Date().toISOString(),s={...e||{},device_id:globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id")||null,deviceId:globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id")||null,updated_at:a,updatedAt:a},r=M(),{error:i}=await r.from("vehicle_logs").upsert({revision_id:t,data:s,updated_at:s.updated_at},{onConflict:"revision_id"});return i?(console.error("차계부 저장 실패:",i),!1):!0}async loadVehicleLog(){if(!C())return null;const e=this.currentRevisionId||await this.getActiveRevisionId();if(!e)return null;const t=M(),{data:a,error:s}=await t.from("vehicle_logs").select("data").eq("revision_id",e).single();return s?(s.code==="PGRST116"||console.error("차계부 로드 실패:",s),null):a==null?void 0:a.data}getDeviceScopedSettingsKey(e="app_settings"){const t=globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id")||"default-device";return e==="app_settings"?`app_settings_${t}`:`${e}_${t}`}async saveSettings(e,t){if(!C())return!1;const a=this.currentRevisionId||await this.getActiveRevisionId();if(!a)return!1;const s=e==="app_settings"?this.getDeviceScopedSettingsKey():e,r=M(),{error:i}=await r.from("settings").upsert({revision_id:a,key:s,value:t},{onConflict:"revision_id,key"});return i?(console.error("설정 저장 실패:",i),!1):!0}async loadSettings(e,t=null){var l;if(!C())return t;const a=this.currentRevisionId||await this.getActiveRevisionId();if(!a)return t;const s=e==="app_settings"?this.getDeviceScopedSettingsKey():e,r=M(),{data:i,error:n}=await r.from("settings").select("value").eq("revision_id",a).eq("key",s).maybeSingle();return n?n.code==="PGRST116"?((l=(await r.from("settings").select("value").eq("revision_id",a).eq("key","app_settings").maybeSingle()).data)==null?void 0:l.value)??t:(console.error("설정 로드 실패:",n),t):(i==null?void 0:i.value)??t}async subscribeToTable(e,t){if(!C())return null;const a=await this.getActiveRevision(),s=a==null?void 0:a.id;return s?M().channel(`${e}_changes`).on("postgres_changes",{event:"*",schema:"public",table:e,filter:`revision_id=eq.${s}`},n=>t(n)).subscribe():null}unsubscribe(e){e&&M().removeChannel(e)}async getActiveRevisionId(){if(this.currentRevisionId)return this.currentRevisionId;const e=await this.getActiveRevision();return e==null?void 0:e.id}async updateAppSettings(e){var m;if(!C())return!1;const t=this.currentRevisionId||await this.getActiveRevisionId();if(!t)return!1;const a=this.getDeviceScopedSettingsKey(),s=M(),{data:r,error:i}=await s.from("settings").select("value").eq("revision_id",t).eq("key",a).maybeSingle();if(i&&i.code!=="PGRST116")return console.error("기존 디바이스 설정 로드 실패:",i),!1;const n=r?{data:null}:await s.from("settings").select("value").eq("revision_id",t).eq("key","app_settings").maybeSingle(),d={...(r==null?void 0:r.value)||((m=n.data)==null?void 0:m.value)||{},...e};return this.saveSettings("app_settings",d)}}class la{constructor(e="logistics_"){this.prefix=e,this.schedulePrefix="schedule_",this._isRealtimeUpdate=!1,this._lastCloudSyncKey=null}setRealtimeUpdate(e){this._isRealtimeUpdate=e}_saveJSON(e,t){localStorage.setItem(e,JSON.stringify(t))}_loadJSON(e,t){const a=localStorage.getItem(e);try{return a?JSON.parse(a):t}catch(s){return console.error("Failed to parse JSON from localStorage for key:",e,s),t}}async _syncToSupabase(e,...t){if(this._isRealtimeUpdate||globalThis.__appCloudSyncGuard)return console.log("동기화 락 활성화 - Supabase 저장 스킵"),null;const a=`${e}:${JSON.stringify(t)}`;if(this._lastCloudSyncKey===a)return!0;if(C())try{return await new ae()[e](...t)===!1?!1:(this._lastCloudSyncKey=a,!0)}catch(s){return console.error(`Supabase ${e} 실패:`,s),!1}return null}_saveString(e,t){localStorage.setItem(e,t)}_loadString(e,t){return localStorage.getItem(e)||t}_getDeviceScopedKey(e){const t=globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id")||"default-device";return`${this.prefix}${e}_${t}`}_saveDeviceScopedJSON(e,t){this._saveJSON(this._getDeviceScopedKey(e),t)}_loadDeviceScopedJSON(e,t){const a=this._getDeviceScopedKey(e),s=this._loadJSON(a,null);if(s!==null)return s;const r=this._loadJSON(`${this.prefix}${e}`,t);return r!==t&&this._saveJSON(a,r),r}_saveDeviceScopedString(e,t){this._saveString(this._getDeviceScopedKey(e),t)}_loadDeviceScopedString(e,t){const a=this._getDeviceScopedKey(e),s=this._loadString(a,null);if(s!==null)return s;const r=this._loadString(`${this.prefix}${e}`,t);return r!==t&&this._saveString(a,r),r}async saveSchedule(e,t){const a=new Date().toISOString(),s={...t||{},device_id:globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id")||null,deviceId:globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id")||null,updated_at:a,updatedAt:a};this._saveJSON(`${this.schedulePrefix}${e}`,s),await this._syncToSupabase("saveSchedule",e,s)}loadScheduleForDate(e){return this._loadJSON(`${this.schedulePrefix}${e}`,null)}getSavedScheduleDates(){return Object.keys(localStorage).filter(e=>e.startsWith(this.schedulePrefix)).map(e=>e.substring(this.schedulePrefix.length)).sort((e,t)=>new Date(t).getTime()-new Date(e).getTime())}async deleteSchedule(e){localStorage.removeItem(`${this.schedulePrefix}${e}`),await this._syncToSupabase("deleteSchedule",e)}async saveAgencies(e){return this._saveJSON(`${this.prefix}agencies`,e),this._syncToSupabase("saveAgencies",e)}loadAgencies(){return this._loadJSON(`${this.prefix}agencies`,[])}async saveCourses(e){return this._saveJSON(`${this.prefix}courses`,e),this._syncToSupabase("saveCourses",e)}loadCourses(){return this._loadJSON(`${this.prefix}courses`,[])}async saveDrivers(e){this._saveJSON(`${this.prefix}drivers`,e),await this._syncToSupabase("saveDrivers",e)}loadDrivers(){return this._loadJSON(`${this.prefix}drivers`,[])}saveTravelTimes(e){this._saveJSON(`${this.prefix}travelTimes`,e)}loadTravelTimes(){return this._loadJSON(`${this.prefix}travelTimes`,{})}saveColumnWidths(e){this._saveDeviceScopedJSON("columnWidths",e)}loadColumnWidths(){return this._loadDeviceScopedJSON("columnWidths",null)}saveShowMessageArrivalTime(e){this._saveDeviceScopedJSON("showMessageArrivalTime",e)}loadShowMessageArrivalTime(){return this._loadDeviceScopedJSON("showMessageArrivalTime",!0)}saveTimePickerQuickTimes(e){this._saveDeviceScopedJSON("timePickerQuickTimes",e)}loadTimePickerQuickTimes(){return this._loadDeviceScopedJSON("timePickerQuickTimes",null)}async saveVehicleLog(e){const t=new Date().toISOString(),a={...e||{},device_id:globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id")||null,deviceId:globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id")||null,updated_at:t,updatedAt:t};this._saveJSON(`${this.prefix}vehicleLog`,a),await this._syncToSupabase("saveVehicleLog",a)}loadVehicleLog(){return this._loadJSON(`${this.prefix}vehicleLog`,null)}savePreferredNavApp(e){this._saveDeviceScopedString("preferredNavApp",e)}loadPreferredNavApp(){return this._loadDeviceScopedString("preferredNavApp","")}saveTheme(e){this._saveDeviceScopedString("theme",e)}loadTheme(){return this._loadDeviceScopedString("theme",null)}saveDriverName(e){this._saveDeviceScopedString("driverName",e)}loadDriverName(){return this._loadDeviceScopedString("driverName","")}saveMessageFontSize(e){this._saveDeviceScopedString("messageFontSize",e),C()&&new ae().updateAppSettings({messageFontSize:parseInt(e,10)}).catch(a=>console.error("Supabase messageFontSize 저장 실패:",a))}loadMessageFontSize(){return this._loadDeviceScopedString("messageFontSize","100")}saveGlobalFontSize(e){const t=this.normalizeGlobalFontSize(e);this._saveDeviceScopedString("globalFontSize",String(t)),C()&&new ae().updateAppSettings({globalFontSize:t}).catch(s=>console.error("Supabase globalFontSize 저장 실패:",s))}loadGlobalFontSize(){const e=this._loadDeviceScopedString("globalFontSize","100"),t=this.normalizeGlobalFontSize(e);return String(t)!==e&&this._saveDeviceScopedString("globalFontSize",String(t)),String(t)}normalizeGlobalFontSize(e){const t=Number.parseInt(e,10);return Number.isFinite(t)?Math.max(80,Math.min(200,t)):100}getAlwaysSendSms(){return this._loadDeviceScopedJSON("alwaysSendSms",!1)}setAlwaysSendSms(e){this._saveDeviceScopedJSON("alwaysSendSms",e)}saveAutoBackupSettings(e){this._saveJSON(`${this.prefix}autoBackupSettings`,e)}loadAutoBackupSettings(){return this._loadJSON(`${this.prefix}autoBackupSettings`,{enabled:!1,trigger:"daily",lastDate:null})}saveGoogleMapsApiKey(e){this._saveString(`${this.prefix}googleMapsApiKey`,e)}loadGoogleMapsApiKey(){return this._loadString(`${this.prefix}googleMapsApiKey`,null)}saveGpsAutoRecordEnabled(e){this._saveDeviceScopedJSON("gpsAutoRecordEnabled",e)}loadGpsAutoRecordEnabled(){return this._loadDeviceScopedJSON("gpsAutoRecordEnabled",!0)}saveAutoSmsOnDepartureEnabled(e){this._saveDeviceScopedJSON("autoSmsOnDepartureEnabled",e)}loadAutoSmsOnDepartureEnabled(){return this._loadDeviceScopedJSON("autoSmsOnDepartureEnabled",!0)}saveAutoNavigationOnDepartureEnabled(e){this._saveDeviceScopedJSON("autoNavigationOnDepartureEnabled",e)}loadAutoNavigationOnDepartureEnabled(){return this._loadDeviceScopedJSON("autoNavigationOnDepartureEnabled",!1)}saveCorrectionState(e,t){this._saveJSON(`${this.prefix}correction_${e}`,t)}loadCorrectionState(e){return this._loadJSON(`${this.prefix}correction_${e}`,null)}clearCorrectionState(e){localStorage.removeItem(`${this.prefix}correction_${e}`)}getDatesWithPendingCorrections(){const e=`${this.prefix}correction_`;return Object.keys(localStorage).filter(t=>t.startsWith(e)).map(t=>t.substring(e.length))}saveSupabaseUrl(e){this._saveString(`${this.prefix}supabaseUrl`,e)}loadSupabaseUrl(){return this._loadString(`${this.prefix}supabaseUrl`,Me)}saveSupabaseAnonKey(e){this._saveString(`${this.prefix}supabaseAnonKey`,e)}loadSupabaseAnonKey(){return this._loadString(`${this.prefix}supabaseAnonKey`,De)}saveSupabaseEnabled(e){this._saveJSON(`${this.prefix}supabaseEnabled`,e)}loadSupabaseEnabled(){return this._loadJSON(`${this.prefix}supabaseEnabled`,!1)}}class ca{constructor(){this.watcherId=null}startWatching(e,t){if(!("geolocation"in navigator)){t(new Error("이 브라우저에서는 GPS 기능을 지원하지 않습니다."));return}this.watcherId!==null&&this.stopWatching();const a={enableHighAccuracy:!0,timeout:1e4,maximumAge:0};return this.watcherId=navigator.geolocation.watchPosition(e,t,a),this.watcherId}stopWatching(){this.watcherId!==null&&"geolocation"in navigator&&(navigator.geolocation.clearWatch(this.watcherId),this.watcherId=null)}calculateDistance(e,t,a,s){if(e==a&&t==s)return 0;const r=6371e3,i=e*Math.PI/180,n=a*Math.PI/180,l=(a-e)*Math.PI/180,d=(s-t)*Math.PI/180,m=Math.sin(l/2)*Math.sin(l/2)+Math.cos(i)*Math.cos(n)*Math.sin(d/2)*Math.sin(d/2),y=2*Math.atan2(Math.sqrt(m),Math.sqrt(1-m));return r*y}requestPermission(){return new Promise((e,t)=>{if(!("geolocation"in navigator))return t("GPS 미지원 브라우저");navigator.geolocation.getCurrentPosition(e,t)})}}class ga{constructor(){this.db=null,this.dbName="LogisticsAppDB",this.version=2}async open(){return new Promise((e,t)=>{if(this.db){e(this.db);return}const a=indexedDB.open(this.dbName,this.version);a.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains("fileHandles")||r.createObjectStore("fileHandles",{keyPath:"id"}),r.objectStoreNames.contains("sessionState")||r.createObjectStore("sessionState",{keyPath:"id"})},a.onsuccess=s=>{this.db=s.target.result,e(this.db)},a.onerror=s=>{console.error("IndexedDB error:",s.target.errorCode),t(s.target.errorCode)}})}async set(e,t){const a=await this.open();return new Promise((s,r)=>{const i=a.transaction(e,"readwrite");i.oncomplete=()=>s(),i.onerror=()=>r(i.error),i.objectStore(e).put(t)})}async get(e,t){const a=await this.open();return new Promise(s=>{const n=a.transaction(e,"readonly").objectStore(e).get(t);n.onsuccess=()=>{s(n.result)},n.onerror=()=>{s(void 0)}})}async delete(e,t){const a=await this.open();return new Promise((s,r)=>{const i=a.transaction(e,"readwrite");i.oncomplete=()=>s(),i.onerror=()=>r(i.error),i.objectStore(e).delete(t)})}async getAll(e){const t=await this.open();return new Promise(a=>{const i=t.transaction(e,"readonly").objectStore(e).getAll();i.onsuccess=()=>{a(i.result)},i.onerror=()=>{a([])}})}async saveSessionState(e){const t={...e};return delete t.analysisDirHandle,delete t.notificationTimer,delete t.draggedStopId,delete t.isResizing,Object.keys(t).forEach(a=>{a.startsWith("show")&&a.endsWith("Modal")&&(t[a]=!1)}),this.set("sessionState",{id:"lastSession",state:t,timestamp:new Date().toISOString()})}async loadSessionState(){const e=await this.get("sessionState","lastSession");return e&&e.state?e.state:null}async saveFileHandle(e,t){return this.set("fileHandles",{id:e,handle:t})}async getFileHandle(e){const t=await this.get("fileHandles",e);return t?t.handle:null}}const F={escapeHtml(o){return String(o??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])},matchText(o,e){if(!o)return!1;if(!e)return!0;const t=String(o).toLowerCase(),a=String(e).toLowerCase();if(t.includes(a))return!0;if(/[가-힣]/.test(a))return!1;const s=["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"],r=l=>{const d=l.charCodeAt(0);if(d>=44032&&d<=55203){const m=d-44032,y=Math.floor(m/(21*28));return s[y]}return s.includes(l)?l:""},i=Array.from(t).map(r).join(""),n=Array.from(a).map(r).join("");return!!(n.length>0&&i.includes(n))},formatDate(o){const e=new Date(o),t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${s}`},isTimeInUnavailableRange(o,e){if(!e||!o)return!1;const[t,a]=o.split(":").map(Number),s=t*60+a,r=e.split(",").map(i=>i.trim());for(const i of r){const[n,l]=i.split("-");if(!n||!l)continue;const[d,m]=n.split(":").map(Number),[y,h]=l.split(":").map(Number),w=d*60+m,x=y*60+h;if(s>=w&&s<=x)return!0}return!1},formatTimeRangeInput(o){return o?o.split(",").map(e=>{const t=e.trim().split("-");if(t.length===2){const a=t[0].trim().replace(/[^0-9]/g,""),s=t[1].trim().replace(/[^0-9]/g,""),r=i=>i.length===4?`${i.substring(0,2)}:${i.substring(2,4)}`:i;return`${r(a)}-${r(s)}`}return e.trim()}).join(", "):""},debounce(o,e){let t;return function(...a){const s=this;clearTimeout(t),t=setTimeout(()=>o.apply(s,a),e)}},generateId(){return Date.now()+Math.random()},toCamelCase(o){return o?o.replace(/-([a-z])/g,e=>e[1].toUpperCase()):""},formatDay(o){if(!o)return"";const e=o.split("-");return e.length===3?e[2]:o}};class _{static calculateMaintenanceAlerts(e,t){var y,h;const a=[],s=e.mileage||[],r=e.maintenance||[],i=((y=e.settings)==null?void 0:y.maintenanceIntervals)||{};if(!s.length||!i)return a;const n=s.reduce((w,x)=>Math.max(w,x.value),0),l=new Date,d=((h=e.settings)==null?void 0:h.deletedDefaultCategories)||[];return t.filter(w=>w!=="기타"&&!d.includes(w)).forEach(w=>{const x=i[w];if(!x)return;const u=typeof x=="object"?x.km:x,p=typeof x=="object"?x.months:0;if(u<=0&&p<=0)return;const v=r.filter(N=>N.item===w).sort((N,V)=>new Date(V.date)-new Date(N.date))[0];let k=(v==null?void 0:v.mileage)||0,S=v?new Date(v.date):null,I=0,U=0,P="none";if(u>0){const N=n-k;I=Math.min(N/u*100,100),U=Math.max(u-N,0),I>=100?P="urgent":I>=85?P="warning":P="good"}let W=0,B=0,z="none";if(p>0&&S){const N=(l.getFullYear()-S.getFullYear())*12+(l.getMonth()-S.getMonth());W=Math.min(N/p*100,100),B=Math.max(p-N,0),W>=100?z="urgent":W>=85?z="warning":z="good"}const se={urgent:4,warning:3,caution:2,good:1,none:0},Y=se[P]>se[z]?P:z;Y!=="none"&&Y!=="good"&&a.push({category:w,kmProgress:I,kmRemaining:U,kmStatus:P,monthProgress:W,monthRemaining:B,monthStatus:z,overallStatus:Y,lastMileage:k,lastDate:S,currentMileage:n})}),a.sort((w,x)=>{const u={urgent:4,warning:3,caution:2};return u[x.overallStatus]-u[w.overallStatus]})}static formatHHMM(e){if(e==null||isNaN(e)||e<0)return"-";const t=Math.floor(e/3600),a=Math.floor(e%3600/60);return t===0?`${a}분`:`${t}시간 ${a}분`}static formatMinutes(e){return e==null||isNaN(e)||e<0?"-":e===0?"0분":`${Math.round(e/60)}분`}static calculateTime(e,t){if(!e||t===null||t===void 0||isNaN(t))return"-";const[a,s]=e.split(":"),r=new Date(`2000-01-01T${a.padStart(2,"0")}:${s.padStart(2,"0")}:00`);if(isNaN(r.getTime()))return"-";r.setSeconds(r.getSeconds()+t);const i=String(r.getHours()).padStart(2,"0"),n=String(r.getMinutes()).padStart(2,"0");return`${i}:${n}`}static calculateWorkTime(e,t){return t?t.avgWorkTimeInSeconds!==void 0&&t.avgWorkTimeInSeconds!==null?t.avgWorkTimeInSeconds:15*60:0}static getTravelTime(e,t,a={}){if(e===void 0||t===void 0||e===null||t===null)return null;const s=`${e}-${t}`,r=`${t}-${e}`,i=a||{};return Object.prototype.hasOwnProperty.call(i,s)?Number(i[s]):Object.prototype.hasOwnProperty.call(i,r)?Number(i[r]):null}static calculateScheduleTimes(e,t,a,s){if(!e||!e.length||!t)return[];const r=[];let i=0,n=this.ASAN_FACTORY.id;const[l,d]=t.split(":"),m=new Date(`2000-01-01T${l.padStart(2,"0")}:${d.padStart(2,"0")}:00`),y=!isNaN(m.getTime());return e.forEach((h,w)=>{var N;const x=h.agencyId?a.get(h.agencyId):null;let u=0,p=0,v=0,k=0;const S=this.getTravelTime(n,h.agencyId,s),I=S!==null?S*60:null,U=Number.isFinite(h.manualTravelTimeInMinutes)?Number(h.manualTravelTimeInMinutes)*60:null,P=!!(App.state&&(App.state.isCompleted||(N=App.state.courseCompletionStatus)!=null&&N[h.courseId])),W=!!(h.manualArrivalTime&&y&&!P);if(h.groupId&&w>0&&e[w-1].groupId===h.groupId?u=0:U!==null&&!P?u=U:u=I??0,W)try{const[V,ge]=h.manualArrivalTime.split(":"),Q=new Date(`2000-01-01T${V.padStart(2,"0")}:${ge.padStart(2,"0")}:00`);isNaN(Q)?p=i+u:(p=(Q.getTime()-m.getTime())/1e3,u=p-i)}catch{p=i+u}else p=i+u;v=x?this.calculateWorkTime(h,x):0;let B=h.actualWorkTimeInSeconds!==void 0&&h.actualWorkTimeInSeconds!==null?Number(h.actualWorkTimeInSeconds):v;if(h.manualDepartureTime&&y)try{const[V,ge]=h.manualDepartureTime.split(":"),Q=new Date(`2000-01-01T${V.padStart(2,"0")}:${ge.padStart(2,"0")}:00`);isNaN(Q)?k=p+B:(k=(Q.getTime()-m.getTime())/1e3,B=k-p)}catch{k=p+B}else k=p+B;const z=h.manualDepartureTime||h.actualWorkTimeInSeconds!==void 0&&h.actualWorkTimeInSeconds!==null?B:v,se=u<0||u>18e3,Y=B<0||B>10800;r.push({...h,agency:x,predictedTravelTimeInSeconds:I,travelTimeInSeconds:u,arrivalTimeInSeconds:p,workTimeInSeconds:v,actualWorkTimeInSeconds:z,departureTimeInSeconds:k,isPathDataComplete:this.isPathDataComplete(h,e[w+1],s),isAbnormalTravelTime:se,isAbnormalWorkTime:Y,isArrivalEditable:!0,isDepartureEditable:!0}),i=k,n=h.agencyId}),r}static isPathDataComplete(e,t,a){if(!e.agencyId)return!1;const s=e.agencyId,r=t?t.agencyId:this.ASAN_FACTORY.id;return this.getTravelTime(s,r,a)!==null}static calculateTotals(e,t={}){const a=e.reduce((d,m)=>d+(Number(m.travelTimeInSeconds)||0),0);let s=null,r=null;e.forEach(d=>{Number(d.agencyId)>0&&(d.groupId&&d.groupId===r||(s=d,r=d.groupId||null))});const i=s?Number(this.getTravelTime(s.agencyId,this.ASAN_FACTORY.id,t)):0,n=a+(Number.isFinite(i)&&i>0?i*60:0),l=e.reduce((d,m)=>d+(Number(m.actualWorkTimeInSeconds)||0),0);return{totalTravelTime:n,totalWorkTime:l}}static getRotationsForDay(e,t,a){const s=[];a.forEach(i=>{const n=t.find(d=>d.id===i);if(!n)return;const l=e.filter(d=>d.courseId===i);l.length>0&&s.push({course:n,stops:l})});const r=e.filter(i=>i.courseId===null||!a.includes(i.courseId));return r.length>0&&s.push({course:{id:null,name:"코스 미지정"},stops:r}),s}static timeStringToMinutes(e){if(!e||!/^\d{2}:\d{2}$/.test(e))return null;const[t,a]=e.split(":").map(Number);return t*60+a}static updateAverageTravelTimes(e,t,a,s){const r={...t},i=[s];let n=null;for(const l of a)l.groupId&&n===l.groupId||(i.push(l.agencyId),n=l.groupId);i.push(s);for(let l=0;l<i.length-1;l++){const d=i[l],m=i[l+1];if(d==null||d===""||m===null||m===void 0||m==="")continue;const y=e[d],h=e[m];if(!(y!=null&&y.departure)||!(h!=null&&h.arrival))continue;const w=this.timeStringToMinutes(y.departure),x=this.timeStringToMinutes(h.arrival);if(w===null||x===null)continue;let u=x-w;if(u<0&&(u+=24*60),u<1||u>300)continue;const p=`${d}-${m}`,v=`${m}-${d}`,k=r[p];let S;k!=null?k>300?S=u:Math.abs(u-k)>60?S=Math.round(k*.7+u*.3):S=Math.round((k+u)/2):S=u,r[p]=S,r[v]=S}return r}static calculateDistanceType(e,t,a){let s=!1,r=!1;for(const l of e){const d=App.state.cache.agenciesMap.get(l.agencyId);d&&(d.type==="초장거리"&&(r=!0),d.type==="중장거리"&&(s=!0))}let i=null,n=null;if(t.size>0){let l=1/0,d=1/0;t.forEach(m=>{const y=a.find(h=>h.id===m);y&&(y.midRangeMinStops!=null&&y.midRangeMinStops<l&&(l=y.midRangeMinStops),y.longRangeMinStops!=null&&y.longRangeMinStops<d&&(d=y.longRangeMinStops))}),l!==1/0&&(i=l),d!==1/0&&(n=d)}return r||n!==null&&e.length>=n?"초장거리":s||i!==null&&e.length>=i?"중장거리":null}}Pe(_,"ASAN_FACTORY",{id:0,name:"연세유업 아산공장",address:"충남 아산시 음봉면 음봉로 829",latitude:36.827737,longitude:127.098371});function be(o){var r;const e=Number(o.dataset.responsiveFontScale);if(!Number.isFinite(e))return;const t=((r=o.ownerDocument.defaultView)==null?void 0:r.innerWidth)||window.innerWidth,s=17+(Math.min(Math.max(t,360),1440)-360)/1080*8;o.style.fontSize=`${s*e/100}px`}function Ue(o,e){o&&(o.dataset.responsiveFontScale=String(e),be(o))}window.addEventListener("resize",()=>{var t;be(document.documentElement);const o=document.querySelector('iframe[title="파일 분석"]'),e=(t=o==null?void 0:o.contentDocument)==null?void 0:t.documentElement;e&&be(e)});var le,ze;class Ie{static renderDropdown(){if(App.state.isEditingLocked||App.state.isCorrectionModeActive)return"";const e=new Set(App.state.editableStops.map(t=>t.courseId).filter(t=>t!==null));return`
            <div class="relative" data-course-manager-container>
                <button data-action="toggle-course-manager" 
                        class="w-full sm:w-48 text-left p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 flex justify-between items-center text-sm">
                    <span>${e.size>0?`${e.size}개 코스 선택됨`:"코스 선택"}</span>
                    <svg class="w-4 h-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                    </svg>
                </button>
                ${App.state.isCourseManagerOpen?c(this,le,ze).call(this):""}
            </div>
        `}static renderListContent(){const e=App.state.courseManagerSearchQuery,t=App.state.courses.filter(s=>e?App.utils.matchText(s.name,e):!0),a=new Set(App.state.editableStops.map(s=>s.courseId).filter(s=>s!==null));return t.sort((s,r)=>Number(a.has(r.id))-Number(a.has(s.id))),t.length===0?'<p class="px-4 py-2 text-sm text-gray-500">일치하는 코스가 없습니다.</p>':t.map(s=>`
            <label class="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                <input type="checkbox" 
                       data-action="update-daily-courses" 
                       data-course-id="${s.id}" 
                       class="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" 
                       ${a.has(s.id)?"checked":""}>
                <span class="ml-3">${s.name}</span>
            </label>
        `).join("")}static updateList(){if(!App.state.isCourseManagerOpen)return;const e=document.getElementById("course-manager-list");e&&(e.innerHTML=this.renderListContent())}}le=new WeakSet,ze=function(){return`
            <div class="absolute z-20 mt-1 w-56 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black dark:ring-gray-600 ring-opacity-5 focus:outline-none">
                <div class="p-2 border-b border-gray-200 dark:border-gray-700">
                    <input type="text" id="course-manager-search" 
                           placeholder="코스 검색 (초성 가능)" 
                           value="${App.state.courseManagerSearchQuery}" 
                           class="w-full text-sm p-1.5 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:ring-indigo-500 focus:border-indigo-500">
                </div>
                <div id="course-manager-list" class="py-1 max-h-60 overflow-y-auto" role="menu" aria-orientation="vertical">
                    ${this.renderListContent()}
                </div>
            </div>
        `},O(Ie,le);var E,He,Ge,Ve,We,qe,Je;class Te{static render(e){const t=e.agencyId?App.state.cache.agenciesMap.get(e.agencyId):null,a=App.state.isEditingLocked||App.state.isCorrectionModeActive;return c(this,E,He).call(this,e,t,a)}static renderListContent(){const e=App.state.agencySelectorSearchQuery,t=c(this,E,We).call(this),a=e?t.filter(s=>App.utils.matchText(s.name,e)):t;return`
            <button data-action="select-agency" 
                    data-agency-id="" 
                    class="block w-full text-left px-3 py-2 text-sm text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-700" 
                    role="option">
                - 대리점 선택 해제 -
            </button>
            ${a.length>0?a.map(s=>c(this,E,qe).call(this,s)).join(""):c(this,E,Je).call(this)}
        `}static updateList(){const e=App.state.activeAgencySelectorStopId;if(e===null)return;const t=document.getElementById(`agency-selector-list-container-${e}`);t&&(t.innerHTML=this.renderListContent())}static updateForRow(e){const t=document.querySelector(`.schedule-row[data-stop-id='${e}']`);if(!t)return;const a=App.state.editableStops.find(r=>r.id===e);if(!a)return;const s=t.querySelector(`[data-custom-select-id="${e}"]`);if(s){const r=this.render(a);s.outerHTML=r}}}E=new WeakSet,He=function(e,t,a){return`
            <div class="flex-grow" data-custom-select-id="${e.id}">
                <button onclick="App.actions.openAgencySelectorModal(null, this)" 
                        data-stop-id="${e.id}" 
                        class="w-full text-left bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 border-0 focus:ring-0 p-2 rounded cursor-pointer min-h-[44px] touch-manipulation" 
                        ${a?"disabled":""} 
                        aria-haspopup="dialog">
                    ${t?c(this,E,Ge).call(this,t):c(this,E,Ve).call(this)}
                </button>
            </div>
        `},Ge=function(e){const t=e.palletMethod??(e.unloadingMethod==="지게차"?"forklift":"manual"),a=e.unloadingDoor??(e.doorLocation==="옆문"?"side":"rear"),s=t==="forklift"?"지게차":"수작업",r=a==="side"?"옆문":"뒷문",i=e.palletSlipIssued===!0||e.palletSlipIssued==="true"||e.palletSlipIssued==="on";return`
            <span class="block text-2xl leading-tight font-semibold text-indigo-700 dark:text-indigo-300 sm:text-sm">${e.name}</span>
            <span class="block text-xl leading-tight text-gray-600 dark:text-gray-300 sm:text-xs">하차방법: ${s}</span>
            <span class="block text-xl leading-tight text-gray-600 dark:text-gray-300 sm:text-xs">하차시 문위치: ${r}</span>
            <span class="block text-xl leading-tight text-gray-600 dark:text-gray-300 sm:text-xs">파레트 이동전표: ${i?"발행":"미발행"}</span>
            <span class="block text-xl leading-tight text-gray-600 dark:text-gray-300 sm:text-xs">납품 불가시간: ${e.unavailableTimes||"-"}</span>
            ${e.memo?`
                <span class="block whitespace-pre-wrap text-xl leading-tight text-gray-500 dark:text-gray-400 sm:text-xs">${e.memo}</span>
            `:""}
        `},Ve=function(){return'<span class="text-gray-400">대리점 선택</span>'},We=function(){return App.state.agencies.filter(e=>!e.isDeleted).sort((e,t)=>(e.priority??99)-(t.priority??99)||e.name.localeCompare(t.name,"ko-KR"))},qe=function(e){return`
            <button data-action="select-agency" 
                    data-agency-id="${e.id}" 
                    class="block w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-700" 
                    role="option">
                ${e.name}
            </button>
        `},Je=function(){return'<div class="px-3 py-2 text-sm text-gray-500">결과 없음</div>'},O(Te,E);var $,Ke,Ye,Qe,Xe,Ze,et,tt,at,st,rt,it,ot,nt,dt;class ye{static render(e){const{course:t,stops:a}=e,s=t.id,r=App.state.departureTimesByCourse[s]||"07:30",i=App.calculations.calculateScheduleTimes(a,r,App.state.cache.agenciesMap,App.state.travelTimes),n=_.calculateTotals(i,App.state.travelTimes),l=App.getters.getRotationsForDay().length,d=t.id===null||t.id===void 0?new Set:new Set([Number(t.id)]),m=_.calculateDistanceType(a,d,App.state.courses),y=l>1?"text-blue-700 dark:text-sky-300":m==="초장거리"?"text-red-700 dark:text-red-300":m==="중장거리"?"text-amber-800 dark:text-yellow-300":"text-indigo-700 dark:text-indigo-300";return`
            <div class="space-y-4">
                ${c(this,$,Ye).call(this,t,y)}
                ${c(this,$,Qe).call(this,s)}
                <div class="schedule-rows space-y-2 sm:space-y-3" data-course-id="${s}">
                        ${c(this,$,Xe).call(this,t.id)}
                        ${i.length>0?i.map(h=>c(this,$,Ze).call(this,h)).join(""):c(this,$,ot).call(this)}
                </div>
                ${c(this,$,Ke).call(this,t.id)}
                ${c(this,$,nt).call(this,n)}
            </div>
        `}}$=new WeakSet,Ke=function(e){const t=App.state.activeCorrectionCourseId===e,a=App.state.isGpsAutoRecordEnabled;if(!t)return"";const s=App.state.correctionStatesByCourse[e];if(!s)return"";const r=App.calculations.ASAN_FACTORY.id,i=s.currentStep.type==="arrive"&&s.currentStep.locationId===r;if(!i)return"";const n=s.recordedTimes[r]||{},l=n.arrival||"-";return`
            <div class="text-sm bg-gray-100 dark:bg-gray-700/50 rounded-xl border border-dashed border-gray-400 dark:border-gray-600 shadow-sm p-4">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <p class="text-xs font-medium text-gray-500 dark:text-gray-400">복귀지</p>
                        <p class="font-bold text-gray-800 dark:text-gray-100">${App.calculations.ASAN_FACTORY.name}</p>
                    </div>
                    <div class="flex items-center justify-between sm:justify-end gap-3">
                        <span class="text-gray-600 dark:text-gray-300">도착시간</span>
                        <span class="font-bold ${l!=="-"?"text-green-600 dark:text-green-400":""}">${l}</span>
                    </div>
                </div>
                <div class="mt-3 flex items-center justify-end gap-2">
                    ${t&&!n.arrival?`
                        <button data-action="correction-arrive" 
                                data-location-id="${r}" 
                                data-course-id="${e}"
                                class="bg-green-500 text-white px-3 py-1 rounded text-xs hover:bg-green-600 disabled:bg-gray-400"
                                ${a||!i?"disabled":""}>
                            도착
                        </button><button data-action="get-factory-directions"
                                class="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600">
                            길찾기
                        </button>
                    `:""}
                </div>
            </div>
        `},Ye=function(e,t){const a=App.state.activeCorrectionCourseId===e.id,s=App.state.isGpsAutoRecordEnabled;let r=a?"bg-red-500":"bg-orange-500",i="이동시간 기록";return a&&(s?i='<span class="flex items-center"><span class="animate-pulse mr-1">📡</span>GPS 자동 기록 중</span>':i='<span class="flex items-center"><span class="mr-1">✍️</span>수동 기록 중</span>'),`
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
                <h2 class="text-base font-bold ${t}">${e.name}</h2>
                ${App.state.isEditingLocked?"":`
                    <div class="flex items-center gap-2">
                        <button data-action="toggle-correction-mode"
                                data-course-id="${e.id}"
                                class="${r} text-white px-4 py-2 rounded text-sm hover:opacity-80 transition-colors font-medium">
                            ${i}
                        </button>
                        <button data-action="toggle-course-completion" 
                                data-course-id="${e.id}" 
                                class="${App.state.courseCompletionStatus[e.id]?"bg-gray-500":"bg-green-500"} text-white px-4 py-2 rounded text-sm hover:opacity-80 transition-colors font-medium">
                            ${App.state.courseCompletionStatus[e.id]?"완료 취소":"코스 완료"}
                        </button>
                    </div>
                `}
            </div>
        `},Qe=function(e){return`
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
                <!-- 왼쪽: 출발 시간 설정 -->
                <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
                    <div class="flex items-center gap-2">
                        <label for="initialDeparture-${e}" class="text-sm text-gray-700 dark:text-gray-300 font-medium whitespace-nowrap">출발 시간:</label>
                        <input type="text" id="initialDeparture-${e}" 
                               data-course-id="${e}" 
                               value="${App.state.departureTimesByCourse[e]||"07:30"}" 
                               maxlength="5"
                               class="departure-time-input border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2 rounded text-sm w-20 ${App.state.isEditingLocked?"opacity-50 cursor-not-allowed":""}"
                               ${App.state.isEditingLocked?"readonly":""} placeholder="HH:MM" data-time-input="true" data-time-picker="true">
                        <button data-action="open-time-picker" 
                                data-target="initialDeparture-${e}"
                                class="flex min-h-[44px] min-w-[44px] items-center justify-center bg-transparent p-0 ${App.state.isEditingLocked?"opacity-50 cursor-not-allowed":""}" 
                                ${App.state.isEditingLocked?"disabled":""} title="시간 선택">
                            <span class="flex h-[22px] w-[22px] items-center justify-center rounded bg-indigo-500 text-xs text-white">🕐</span>
                        </button>
                        <button data-action="set-departure-now" 
                                data-course-id="${e}" 
                                class="bg-blue-500 text-white px-3 py-2 rounded text-sm hover:bg-blue-600 transition-colors ${App.state.isEditingLocked?"opacity-50 cursor-not-allowed":""}" 
                                ${App.state.isEditingLocked?"disabled":""}>
                            현재 시간
                        </button>
                    </div>
                </div>
                
                <!-- 오른쪽: 경유지 관리 버튼들 -->
                <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                    <div class="flex items-center gap-2">
                        <button data-action="add-stop" 
                                data-course-id="${e}" 
                                class="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600 transition-colors ${App.state.isEditingLocked||App.state.activeCorrectionCourseId!==null?"opacity-50 cursor-not-allowed":""}" 
                                ${App.state.isEditingLocked||App.state.activeCorrectionCourseId!==null?"disabled":""}>
                            경유지 추가
                        </button>
                        <input type="number" id="add-stop-count-${e}" value="1" min="1" max="10" 
                               class="w-16 p-2 text-center border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded text-sm">
                    </div>
                    <button data-action="sort-course" 
                            data-course-id="${e}" 
                            class="bg-green-500 text-white px-4 py-2 rounded text-sm hover:bg-green-600 transition-colors ${App.state.isEditingLocked||App.state.activeCorrectionCourseId!==null?"opacity-50 cursor-not-allowed":""}" 
                            ${App.state.isEditingLocked||App.state.activeCorrectionCourseId!==null?"disabled":""}>
                        코스 정렬
                    </button>
                </div>
            </div>
        `},Xe=function(e){var n;const t=App.state.activeCorrectionCourseId===e,a=App.state.isGpsAutoRecordEnabled,s=t?App.state.correctionStatesByCourse[e]:null,r=t&&s?(n=s.recordedTimes[_.ASAN_FACTORY.id])==null?void 0:n.departure:null,i=t?r||App.state.departureTimesByCourse[e]||"07:30":App.state.departureTimesByCourse[e]||"07:30";return`
            <div class="text-sm bg-gray-100 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-4">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <p class="text-xs font-medium text-gray-500 dark:text-gray-400">출발지</p>
                        <p class="font-bold text-gray-800 dark:text-gray-100">${_.ASAN_FACTORY.name}</p>
                    </div>
                    <div class="flex items-center justify-between sm:justify-end gap-3">
                        <span class="text-gray-600 dark:text-gray-300">출발시간</span>
                        <span class="font-bold ${r?"text-blue-600 dark:text-blue-400":""}">${i}</span>
                    </div>
                </div>
                ${t&&!r?`
                    <div class="mt-3 flex items-center justify-end gap-2">
                        <button data-action="correction-depart" 
                                data-location-id="${_.ASAN_FACTORY.id}" 
                                data-course-id="${e}"
                                class="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600 disabled:bg-gray-400"
                                ${a||!s||s.currentStep.type!=="depart"||s.currentStep.locationId!==_.ASAN_FACTORY.id?"disabled":""}>
                            출발
                        </button>
                    </div>
                `:""}
            </div>
        `},Ze=function(e){const t=e.agency,a=App.state.isEditingLocked||App.state.activeCorrectionCourseId!==null,s=c(this,$,et).call(this,t),r=App.state.selectedStopsForGrouping.has(String(e.id)),i=e.groupId?c(this,$,dt).call(this,e.groupId):null;return`
            <div class="schedule-row group relative select-none rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow p-2 sm:p-4 text-sm ${s} ${r?"ring-2 ring-indigo-400 dark:ring-indigo-500":""}" 
                 data-stop-id="${e.id}" 
                 data-group-id="${e.groupId||""}"
                 draggable="${!a}">
                
                ${i?`<div class="absolute left-0 top-4 bottom-4 w-1.5 rounded-r z-10" style="background-color: ${i};" title="그룹화된 경유지"></div>`:""}

                <div class="flex items-start gap-2">
                    <label class="mt-2 flex min-h-[44px] min-w-[32px] items-start justify-center pt-1">
                        <input type="checkbox" data-action="toggle-group-selection" data-stop-id="${e.id}"
                               aria-label="경유지 그룹 선택"
                               class="h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-indigo-600 focus:ring-indigo-500 bg-white dark:bg-gray-900 ${a?"cursor-not-allowed opacity-50":""}"
                               ${r?"checked":""}
                               ${a?"disabled":""}>
                    </label>
                    <div class="min-w-0 flex-1">
                        ${Te.render(e)}
                    </div>
                </div>

                <div class="mt-2 sm:mt-3">
                    ${c(this,$,tt).call(this,e)}
                    <div class="mt-2 border-t border-gray-200 dark:border-gray-700 pt-2 sm:mt-3 sm:pt-3">
                        ${c(this,$,st).call(this,e)}
                    </div>
                </div>
            </div>
        `},et=function(e){if(!e)return"bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50";switch(e.type){case"중장거리":return"bg-yellow-50 dark:bg-yellow-900/40 hover:bg-yellow-100 dark:hover:bg-yellow-800/50";case"초장거리":return"bg-red-50 dark:bg-red-900/40 hover:bg-red-100 dark:hover:bg-red-800/50";default:return"bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50"}},tt=function(e){const t=App.state.activeCorrectionCourseId===e.courseId,a=t?App.state.correctionStatesByCourse[e.courseId]:null,s=t&&a&&e.agencyId?a.recordedTimes[e.agencyId]:null,r=App.state.isEditingLocked,i=_.calculateTime(App.state.departureTimesByCourse[e.courseId]||"07:30",e.arrivalTimeInSeconds),n=t?(s==null?void 0:s.arrival)||"":e.manualArrivalTime||i,l=_.calculateTime(App.state.departureTimesByCourse[e.courseId]||"07:30",e.departureTimeInSeconds),d=t?(s==null?void 0:s.departure)||"":e.manualDepartureTime||l,m=e.manualTravelTimeInMinutes??Math.round(e.travelTimeInSeconds/60),y=c(this,$,at).call(this,e,n),h=t?"correctionArrivalTime":"manualArrivalTime",w=t?"correctionDepartureTime":"manualDepartureTime";return`
            <div class="grid grid-cols-4 gap-1">
                <div class="min-w-0 rounded-lg border border-gray-200 dark:border-gray-600 bg-white/70 dark:bg-gray-900/30 p-2 text-center">
                    <label for="travelTime-${e.id}" class="mb-1 block whitespace-nowrap text-xs sm:text-sm font-medium text-center text-gray-500 dark:text-gray-400">
                        <span class="sm:hidden">이동(분)</span><span class="hidden sm:inline">이동시간</span>
                    </label>
                    <div class="flex items-center">
                        <input id="travelTime-${e.id}" type="number"
                               class="stop-time-input min-w-0 w-full rounded border-gray-300 dark:border-gray-500 bg-gray-50 dark:bg-gray-700 px-1 py-1 text-center text-lg font-semibold ${r?"cursor-not-allowed":""}"
                               data-property="manualTravelTimeInMinutes" data-stop-id="${e.id}" value="${m}" min="0" max="300" ${r?"readonly":""} title="분 단위로 입력 (최대 300분)">
                    </div>
                </div>
                <div class="min-w-0 rounded-lg border border-gray-200 dark:border-gray-600 bg-white/70 dark:bg-gray-900/30 p-2 text-center">
                    <label for="arrivalTime-${e.id}" class="mb-1 block whitespace-nowrap text-xs sm:text-sm font-medium text-center text-gray-500 dark:text-gray-400">
                        <span class="sm:hidden">도착</span><span class="hidden sm:inline">도착시간</span>
                    </label>
                    <div class="flex flex-col items-stretch gap-1">
                        <input id="arrivalTime-${e.id}" type="text"
                               class="stop-time-input min-w-0 w-full rounded border-gray-300 dark:border-gray-500 bg-gray-50 dark:bg-gray-700 px-1 py-1 text-center text-lg font-semibold ${r?"cursor-not-allowed":""}"
                               data-property="${h}" data-stop-id="${e.id}" value="${n}" ${r?"readonly":""} maxlength="5" placeholder="HH:MM" data-time-input="true" data-time-picker="true">
                        <button data-action="open-time-picker" data-target="arrivalTime-${e.id}"
                                class="flex min-h-[44px] w-full items-center justify-center bg-transparent p-0 ${r?"opacity-50 cursor-not-allowed":""}"
                                ${r?"disabled":""} title="시간 선택" aria-label="도착시간 선택"><span class="flex h-[22px] w-[30px] items-center justify-center rounded bg-indigo-500 text-xs text-white">🕐</span></button>
                    </div>
                    ${y}
                </div>
                <div class="min-w-0 rounded-lg border border-gray-200 dark:border-gray-600 bg-white/70 dark:bg-gray-900/30 p-2 text-center">
                    <span class="mb-1 block whitespace-nowrap text-xs sm:text-sm font-medium text-center text-gray-500 dark:text-gray-400">
                        <span class="sm:hidden">작업</span><span class="hidden sm:inline">작업시간</span>
                    </span>
                    <span data-value="workTime" class="block text-lg font-semibold">${App.calculations.formatMinutes(e.actualWorkTimeInSeconds)}</span>
                </div>
                <div class="min-w-0 rounded-lg border border-gray-200 dark:border-gray-600 bg-white/70 dark:bg-gray-900/30 p-2 text-center">
                    <label for="departureTime-${e.id}" class="mb-1 block whitespace-nowrap text-xs sm:text-sm font-medium text-center text-gray-500 dark:text-gray-400">
                        <span class="sm:hidden">출발</span><span class="hidden sm:inline">출발시간</span>
                    </label>
                    <div class="flex flex-col items-stretch gap-1">
                        <input id="departureTime-${e.id}" type="text"
                               class="stop-time-input min-w-0 w-full rounded border-gray-300 dark:border-gray-500 bg-gray-50 dark:bg-gray-700 px-1 py-1 text-center text-lg font-semibold ${r?"cursor-not-allowed":""}"
                               data-property="${w}" data-stop-id="${e.id}" value="${d}" ${r?"readonly":""} maxlength="5" placeholder="HH:MM" data-time-input="true" data-time-picker="true">
                        <button data-action="open-time-picker" data-target="departureTime-${e.id}"
                                class="flex min-h-[44px] w-full items-center justify-center bg-transparent p-0 ${r?"opacity-50 cursor-not-allowed":""}"
                                ${r?"disabled":""} title="시간 선택" aria-label="출발시간 선택"><span class="flex h-[22px] w-[30px] items-center justify-center rounded bg-indigo-500 text-xs text-white">🕐</span></button>
                    </div>
                </div>
            </div>
        `},at=function(e,t){if(App.state.activeCorrectionCourseId!==null||t==="-"||!e.agencyId)return"";const a=App.state.cache.agenciesMap.get(e.agencyId);return a&&App.utils.isTimeInUnavailableRange(t,a.unavailableTimes)?`
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-yellow-500 inline-block ml-1" viewBox="0 0 20 20" fill="currentColor" title="배송 불가 시간입니다.">
                    <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clip-rule="evenodd" />
                </svg>
            `:""},st=function(e){const t=e.agency,a=App.state.isEditingLocked||App.state.activeCorrectionCourseId!==null,s=t&&t.phone,r=t&&t.address,i=t&&t.memo;return`
            <div class="flex flex-wrap items-center justify-start gap-2">
                <!-- 수정 버튼 -->
                <button data-action="open-agency-edit-modal" 
                        data-agency-id="${t==null?void 0:t.id}"
                        class="flex-shrink-0 rounded-full p-[7px] text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 disabled:cursor-not-allowed disabled:text-gray-300 dark:disabled:text-gray-600" 
                        title="대리점 정보 수정"
                        ${!t||a?"disabled":""}>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-[54px] w-[54px] pointer-events-none" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fill-rule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clip-rule="evenodd" /></svg>
                </button>
                
                <!-- 메모 버튼 -->
                <button data-action="show-memo" 
                        class="flex-shrink-0 rounded-full p-[7px] ${i?"text-yellow-500 dark:text-yellow-400 hover:text-yellow-600 dark:hover:text-yellow-300":"text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"}" 
                        title="${i?"메모 보기/수정":"메모 추가"}" 
                        ${t?"":"disabled"}>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-[54px] w-[54px] pointer-events-none" viewBox="0 0 20 20" fill="currentColor"><path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" /><path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" /></svg>
                </button>

                <!-- 전화 버튼 -->
                <button data-action="make-call" 
                        class="flex-shrink-0 rounded-full p-[7px] disabled:cursor-not-allowed disabled:text-gray-300 disabled:dark:text-gray-600 ${s?"text-green-500 hover:text-green-600 dark:text-green-400 dark:hover:text-green-500":"text-gray-400 dark:text-gray-500"}" 
                        title="전화걸기" 
                        ${s?"":"disabled"}>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-[54px] w-[54px] pointer-events-none" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                </button>

                <!-- 문자 버튼 -->
                <button data-action="send-agency-sms" 
                        class="flex-shrink-0 rounded-full p-[7px] disabled:cursor-not-allowed disabled:text-gray-300 disabled:dark:text-gray-600 ${s?"text-orange-500 hover:text-orange-600 dark:text-orange-400 dark:hover:text-orange-500":"text-gray-400 dark:text-gray-500"}" 
                        title="문자 보내기" 
                        ${s?"":"disabled"}>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-[54px] w-[54px] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>
                </button>

                <!-- 길안내 버튼 -->
                <button data-action="get-directions" 
                        class="min-w-[5rem] flex-grow sm:flex-grow-0 bg-blue-500 text-white px-3 py-2 rounded-lg text-sm font-bold hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed" 
                        title="길안내" 
                        ${r?"":"disabled"}>
                    길안내
                </button>

                <!-- 보정 또는 삭제 버튼 -->
                <div class="flex-shrink-0">
                    ${App.state.activeCorrectionCourseId===e.courseId&&e.agencyId?c(this,$,rt).call(this,e):c(this,$,it).call(this,e,a)}
                </div>
            </div>
        `},rt=function(e){const t=App.state.correctionStatesByCourse[e.courseId],a=App.state.isGpsAutoRecordEnabled;return`
            <div class="flex space-x-2">
                <button data-action="correction-arrive" 
                        data-location-id="${e.agencyId}" 
                        data-course-id="${e.courseId}"
                        class="bg-green-500 text-white px-4 py-2 rounded text-base hover:bg-green-600 disabled:bg-gray-400"
                        ${a||!t||t.currentStep.type!=="arrive"||t.currentStep.locationId!==e.agencyId?"disabled":""}>
                    도착
                </button>
                <button data-action="correction-depart" 
                        data-location-id="${e.agencyId}" 
                        data-course-id="${e.courseId}"
                        class="bg-blue-500 text-white px-4 py-2 rounded text-base hover:bg-blue-600 disabled:bg-gray-400"
                        ${a||!t||t.currentStep.type!=="depart"||t.currentStep.locationId!==e.agencyId?"disabled":""}>
                    출발
                </button>
            </div>
        `},it=function(e,t){var a;return t?"":`
            <button data-action="remove-stop" 
                    class="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300" 
                    aria-label="${((a=e.agency)==null?void 0:a.name)||"경유지"} 삭제">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-[68px] w-[68px] pointer-events-none" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.728-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clip-rule="evenodd" />
                </svg>
            </button>
        `},ot=function(){return`
            <div class="rounded-xl border border-dashed border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 p-6 text-center text-gray-500 dark:text-gray-400">
                경유지를 추가해주세요.
            </div>
        `},nt=function(e){return`
            <div class="schedule-totals rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700/50 p-4">
                <h3 class="mb-3 text-sm font-bold text-gray-700 dark:text-gray-200">코스 합계</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="flex items-center justify-between rounded-lg bg-white/70 dark:bg-gray-800/70 p-3">
                        <span class="text-sm text-gray-600 dark:text-gray-300">총 이동시간</span>
                        <span data-total="travelTime" class="font-bold">${App.calculations.formatHHMM(e.totalTravelTime)}</span>
                    </div>
                    <div class="flex items-center justify-between rounded-lg bg-white/70 dark:bg-gray-800/70 p-3">
                        <span class="text-sm text-gray-600 dark:text-gray-300">총 작업시간</span>
                        <span data-total="workTime" class="font-bold">${App.calculations.formatHHMM(e.totalWorkTime)}</span>
                    </div>
                </div>
            </div>
        `},dt=function(e){if(!e)return null;let t=0;for(let s=0;s<e.length;s++)t=e.charCodeAt(s)+((t<<5)-t),t=t&t;return`hsl(${Math.abs(t%360)}, 60%, 80%)`},O(ye,$);class de{static render(){return`
            <div id="message-preview-container" class="bg-gray-50 dark:bg-gray-900 p-4 rounded mt-4">
                <div class="flex justify-between items-center mb-2">
                    <h3 class="font-bold text-gray-800 dark:text-gray-200">메시지 미리보기</h3>
                    <div class="flex items-center space-x-2">
                        <span class="text-sm font-medium text-gray-600 dark:text-gray-300">글자 크기:</span>
                        <button data-action="change-font-size" data-amount="-10" 
                                class="w-8 h-8 flex items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-full text-lg font-bold hover:bg-gray-300 dark:hover:bg-gray-600" 
                                aria-label="글자 크기 줄이기">-</button>
                        <span id="font-size-display" class="text-sm w-12 text-center font-semibold">
                            ${App.state.messageFontSize}%
                        </span>
                        <button data-action="change-font-size" data-amount="10" 
                                class="w-8 h-8 flex items-center justify-center bg-gray-200 dark:bg-gray-700 rounded-full text-lg font-bold hover:bg-gray-300 dark:hover:bg-gray-600" 
                                aria-label="글자 크기 키우기">+</button>
                    </div>
                </div>
                <p id="message-preview" 
                   class="whitespace-pre-wrap text-gray-800 dark:text-gray-300 p-2 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 h-auto" 
                   style="font-size: ${App.state.messageFontSize}%;">
                   ${this.generateMessageText()}
                </p>
                <div class="flex flex-wrap items-center gap-4 mt-4">
                    <button data-action="send-sms" 
                            class="bg-purple-500 text-white px-4 py-2 rounded text-sm hover:bg-purple-600">
                        문자 보내기
                    </button>
                    <label for="toggle-arrival-time-display" class="flex items-center gap-2 cursor-pointer text-sm text-gray-900 dark:text-gray-200">
                        <input type="checkbox" 
                               id="toggle-arrival-time-display" 
                               data-action="toggle-arrival-time-in-message" 
                               class="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600" 
                               ${App.state.showMessageArrivalTime?"checked":""}>
                        <span>도착예정시간 표시</span>
                    </label>
                </div>
            </div>
        `}static generateMessageText(){let e=App.getters.getRotationsForDay();const t=App.state.messagePreviewFilterCourseId;if(t!==null&&(e=e.filter(r=>r.course.id==t)),e.length===0||App.state.editableStops.length===0)return`[${App.state.selectedDate}] 스케줄 없음`;let a=`[${App.state.selectedDate}] 배송 스케줄
`;App.state.driverName&&(a+=`기사: ${App.state.driverName}
`),a+=`출발지: ${_.ASAN_FACTORY.name}
`,App.state.editableStops,e.forEach((r,i)=>{const n=r.course,l=App.state.departureTimesByCourse[n.id]||"07:30",d=_.calculateScheduleTimes(r.stops,l,App.state.cache.agenciesMap,App.state.travelTimes,{workTimePerBox:App.state.workTimePerBox,workTimePerPalletForklift:App.state.workTimePerPalletForklift,workTimePerPalletManual:App.state.workTimePerPalletManual},App.state.commonPallets),m=r.stops.filter(h=>h.agencyId).length;a+=`
--- ${n.name} (출발: ${l}) ---
`,m>0?d.filter(h=>h.agencyId).forEach((h,w)=>{let x="";App.state.showMessageArrivalTime&&h.arrivalTimeInSeconds!==null&&(x=` (도착: ${_.calculateTime(l,h.arrivalTimeInSeconds)})`);const u=App.state.cache.agenciesMap.get(h.agencyId);u&&(a+=`${w+1}. ${u.name}${x}
`)}):a+=`경유지 없음
`;const y=App.state.additionalMessagesByCourse[n.id];y&&(a+=`
${y}
`)});const s=App.state.additionalMessagesByCourse.null;return s&&(a+=`
[코스 미지정 관련] ${s}
`),a}static update(){const e=document.getElementById("message-preview");e&&(e.textContent=this.generateMessageText(),e.style.fontSize=`${App.state.messageFontSize}%`);const t=document.getElementById("font-size-display");t&&(t.textContent=`${App.state.messageFontSize}%`)}}class pe{static render(){const e=this.checkAllCoursesCompleted(),t=App.state.isCompleted||e;return`
            <div class="max-w-7xl mx-auto space-y-6">
                ${this.renderHeader(t)}
                <div id="schedule-toolbar-area">${this.renderScheduleToolbar()}</div>
                <div id="schedule-content-area"></div>
                ${this.renderFooter()}
                ${de.render()}
            </div>
        `}static checkAllCoursesCompleted(){if(App.state.editableStops.length===0)return!1;const e=[...new Set(App.state.editableStops.map(t=>t.courseId).filter(t=>t!==null))];return e.length===0?App.state.courseCompletionStatus[null]||!1:e.every(t=>App.state.courseCompletionStatus[t])}static renderHeader(e){const t=this.getStatusText(e),a=this.getActionButton(e);return`
            <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <!-- 숨김 새로고침 버튼 (좌측 최상단) -->
                <button data-action="reload-app" 
                        class="absolute -top-4 -left-2 w-8 h-8 opacity-0 cursor-default z-50" 
                        title="새로고침 (Ctrl+F5)" 
                        aria-hidden="true"
                        tabindex="-1">
                </button>
                
                <!-- 상단 바: 기사/코스 선택 + 상태 + 액션 -->
                <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-4 border-b border-gray-200 dark:border-gray-700">
                    <!-- 왼쪽: 기사 및 코스 선택 -->
                    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full lg:w-auto">
                        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
                            <div class="w-full sm:w-auto">
                                <label for="driverName" class="text-xs text-gray-500 dark:text-gray-400 font-medium block mb-1">기사</label>
                                <select id="driverName" class="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2 rounded text-sm w-full sm:w-40" 
                                        ${App.state.isEditingLocked?"disabled":""}>
                                    <option value="">기사 선택</option>
                                    ${App.state.drivers.map(s=>`
                                        <option value="${s.name}" ${App.state.driverName===s.name?"selected":""}>
                                            ${s.name}
                                        </option>
                                    `).join("")}
                                </select>
                            </div>
                            <div class="w-full sm:w-auto">
                                <label class="text-xs text-gray-500 dark:text-gray-400 font-medium block mb-1">코스</label>
                                ${Ie.renderDropdown()}
                            </div>
                        </div>
                    </div>
                    
                    <!-- 오른쪽: 상태 및 액션 -->
                    <div class="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
                        <p class="text-sm font-medium ${this.getStatusClass(e)}">
                            ${t}
                        </p>
                        ${a}
                    </div>
                </div>
            </div>
        `}static renderScheduleToolbar(){const e=App.state.selectedStopsForGrouping.size;return App.state.isEditingLocked||e<2?"":`
            <div id="group-toolbar" class="mb-4 p-4 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-all">
                <p class="text-sm font-medium text-indigo-700 dark:text-indigo-300">
                    <span class="font-bold text-lg">${e}</span>개 경유지 선택됨
                </p>
                <div class="flex items-center gap-2 w-full sm:w-auto">
                    <button data-action="open-group-modal" 
                            class="flex-1 sm:flex-none bg-indigo-500 text-white px-4 py-2 rounded text-sm hover:bg-indigo-600 transition-colors font-medium"
                            title="선택한 경유지의 그룹을 관리합니다.">
                        선택 묶기
                    </button>
                    <button data-action="ungroup-selected-stops"
                            class="flex-1 sm:flex-none bg-gray-500 text-white px-4 py-2 rounded text-sm hover:bg-gray-600 transition-colors font-medium"
                            title="선택된 경유지들의 그룹을 해제합니다.">
                        그룹 해제
                    </button>
                </div>
            </div>
        `}static getStatusText(e){return e?"✅ 완료됨":App.state.isEditingLocked?"읽기 전용":"편집 가능"}static getStatusClass(e){return e?"text-green-600 dark:text-green-400 font-bold":"text-gray-500 dark:text-gray-400"}static getActionButton(e){return App.state.isCompleted?`<button data-action="unlock-editing"
                            class="w-full sm:w-auto bg-yellow-500 text-white px-3 sm:px-4 py-2 sm:py-3 rounded text-xs sm:text-sm hover:bg-yellow-600 min-h-[44px] font-medium">
                        완료 취소 후 수정
                    </button>`:e?`<button data-action="reopen-schedule" 
                            class="w-full sm:w-auto bg-yellow-500 text-white px-3 sm:px-4 py-2 sm:py-3 rounded text-xs sm:text-sm hover:bg-yellow-600 min-h-[44px] font-medium">
                        스케줄 다시 열기
                    </button>`:App.state.isEditingLocked?`<button data-action="unlock-editing" 
                                class="w-full sm:w-auto bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-3 sm:px-4 py-2 sm:py-3 rounded text-xs sm:text-sm hover:bg-gray-300 dark:hover:bg-gray-500 min-h-[44px] font-medium">
                            수정 잠금 해제
                        </button>`:`<button data-action="complete-schedule" 
                                class="w-full sm:w-auto bg-green-500 text-white px-3 sm:px-4 py-2 sm:py-3 rounded text-xs sm:text-sm hover:bg-green-600 min-h-[44px] font-medium">
                            수정 잠금
                        </button>`}static renderFooter(){return`
            <div class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                ${this.renderAdditionalMessageEditor()}
                <div class="mt-6 text-center">
                    <span class="text-xs text-gray-400 dark:text-gray-500">ver ${App.state.appVersion}</span>
                </div>
            </div>
        `}static renderAdditionalMessageEditor(){const t=App.getters.getRotationsForDay().map(r=>r.course).filter(r=>r.id!==null),a=App.state.messagePreviewFilterCourseId,s=App.state.additionalMessagesByCourse[a]||"";return`
            <div class="bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-3">
                    <label for="additional-message-course-selector" class="text-sm text-gray-700 dark:text-gray-300 font-medium whitespace-nowrap">추가 메시지 (코스):</label>
                    <select id="additional-message-course-selector" 
                            class="flex-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2 rounded text-sm" 
                            ${App.state.isEditingLocked?"disabled":""}>
                        <option value="null" ${a===null?"selected":""}>코스 미지정</option>
                        ${t.map(r=>`
                            <option value="${r.id}" ${a==r.id?"selected":""}>
                                ${r.name}
                            </option>
                        `).join("")}
                    </select>
                </div>
                <textarea id="additionalMessage" 
                          class="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-3 rounded text-sm h-24 resize-y" 
                          placeholder="선택된 코스에 대한 추가 메시지" 
                          ${App.state.isEditingLocked?"readonly":""}>${s}</textarea>
            </div>
        `}static updateScheduleContent(){if(App.state.viewMode!=="schedule")return;const e=document.getElementById("schedule-toolbar-area");e&&(e.innerHTML=this.renderScheduleToolbar());const t=document.getElementById("schedule-content-area");if(!t)return;const a=App.getters.getRotationsForDay();if(a.length<=1){const s=a[0]||{course:{id:null,name:"코스 미지정"},stops:App.state.editableStops},r=this.renderCourseMemo(s.course),i=this.renderCourseNote(s.course);t.innerHTML=r+i+ye.render(s)}else t.innerHTML=a.map((s,r)=>{const i=App.state.activeAgencySelectorStopId?App.state.editableStops.find(y=>y.id===App.state.activeAgencySelectorStopId):null,n=i?i.courseId:null,l=s.course.id===n,d=this.renderCourseMemo(s.course),m=this.renderCourseNote(s.course);return`
                    <div class="relative ${l?"z-10":"z-0"} mt-8 pt-6 border-t-4 border-indigo-500 dark:border-indigo-400 rounded-lg bg-gray-50 dark:bg-gray-900/50 shadow-lg p-4">
                        ${d}
                        ${m}
                        ${ye.render(s)}
                    </div>
                `}).join("");de.update()}static renderCourseNote(e){const t=(e==null?void 0:e.id)??"null",a=String(t),s=(e==null?void 0:e.name)||"코스 미지정",r=App.state.courseNotesByCourse[a]||"";return`
            <div class="mb-4 p-3 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
                <label for="course-note-${a}" class="block text-sm font-semibold text-indigo-800 dark:text-indigo-200 mb-2">
                    ${App.utils.escapeHtml(s)} 특이사항
                </label>
                <textarea id="course-note-${a}" data-course-note data-course-id="${a}"
                          class="w-full min-h-20 p-2 rounded border border-indigo-200 dark:border-indigo-700 bg-white dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-200 resize-y"
                          placeholder="이 날짜 코스의 특이사항을 입력하세요."
                          ${App.state.isEditingLocked?"readonly":""}>${App.utils.escapeHtml(r)}</textarea>
            </div>
        `}static renderCourseMemo(e){return!e||!e.memo?"":`
            <div class="mb-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 dark:border-yellow-600 text-base text-gray-700 dark:text-gray-300 flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-yellow-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <span class="whitespace-pre-wrap">${e.memo}</span>
            </div>
        `}}var f,lt,xe,ct,ve,gt,X,ut,re,q,ie,fe,oe,J,we,pt,K;class _e{static render(){return`
            <div class="space-y-4">
                ${c(this,f,lt).call(this)}
                <div id="agencies-list-mobile" class="md:hidden space-y-4">
                    ${c(this,f,xe).call(this)}
                </div>
                <div class="hidden md:block overflow-x-auto shadow border-b border-gray-200 dark:border-gray-700 sm:rounded-lg">
                    ${c(this,f,ct).call(this)}
                </div>
            </div>
        `}static updateList(){const e=document.getElementById("agencies-list-mobile"),t=document.getElementById("agencies-list-desktop");e&&t&&(e.innerHTML=c(this,f,xe).call(this),t.innerHTML=c(this,f,ve).call(this,c(this,f,oe).call(this)))}static updateCourseSelectorList(e){var r;if(!e){document.querySelectorAll('[data-editing-row="true"]').forEach(n=>{var m;const l=n.querySelector("#agency-current-course-list");if(l){l.innerHTML=c(this,f,ie).call(this);const y=(m=l.parentElement)==null?void 0:m.querySelector("p");y&&(y.textContent=`현재 소속 코스 (${c(this,f,q).call(this).length})`)}const d=n.querySelector("#agency-course-selector-list");d&&(d.innerHTML=c(this,f,re).call(this))});return}const t=e.closest('[data-editing-row="true"]');if(!t)return;const a=t.querySelector("#agency-current-course-list");if(a){a.innerHTML=c(this,f,ie).call(this);const i=(r=a.parentElement)==null?void 0:r.querySelector("p");i&&(i.textContent=`현재 소속 코스 (${c(this,f,q).call(this).length})`)}const s=t.querySelector("#agency-course-selector-list");s&&(s.innerHTML=c(this,f,re).call(this))}}f=new WeakSet,lt=function(){const e=App.state.editingAgencyId!==null;return`
            <div class="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div class="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
                    <div class="w-full sm:w-auto">
                        <label for="agency-settings-search" class="sr-only">대리점 검색</label>
                        <input type="text" id="agency-settings-search" 
                               placeholder="대리점 또는 코스명 검색..." 
                               value="${App.state.agencySettingsSearchQuery}" 
                               class="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2 rounded text-sm w-full sm:w-48">
                    </div>
                </div>
                <div class="w-full sm:w-auto flex justify-end">
                    <button data-action="add-new-agency-row" 
                            class="bg-indigo-600 text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed w-full sm:w-auto" 
                            ${e?"disabled":""}>
                        대리점 추가
                    </button>
                </div>
            </div>
        `},xe=function(){const e=c(this,f,oe).call(this);let t="";return App.state.editingAgencyId==="new"&&(t+=c(this,f,X).call(this,null,!0)),t+=e.map(a=>{const s=App.state.editingAgencyId===a.id;return c(this,f,X).call(this,a,s)}).join(""),t},ct=function(){const e=c(this,f,oe).call(this),t="w-full text-left font-medium uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-indigo-400 rounded";return`
            <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700 table-fixed">
                <thead class="bg-gray-50 dark:bg-gray-700">
                    <tr>
                        <th scope="col" class="p-0 text-xs text-gray-500 dark:text-gray-300" style="width: 5%;">
                            <button data-action="sort-agencies" data-key="priority" class="${t} px-3 py-3 text-center">
                                우선순위${c(this,f,K).call(this,"priority")}
                            </button>
                        </th>
                        <th scope="col" class="p-0 text-xs text-gray-500 dark:text-gray-300" style="width: 12%;">
                            <button data-action="sort-agencies" data-key="name" class="${t} px-3 py-3">
                                대리점명${c(this,f,K).call(this,"name")}
                            </button>
                        </th>
                        <th scope="col" class="p-0 text-xs text-gray-500 dark:text-gray-300" style="width: 6%;">
                            <button data-action="sort-agencies" data-key="type" class="${t} px-3 py-3">
                                구분${c(this,f,K).call(this,"type")}
                            </button>
                        </th>
                        <th scope="col" class="p-0 text-xs text-gray-500 dark:text-gray-300" style="width: 6%;">
                            <button data-action="sort-agencies" data-key="palletMethod" class="${t} px-3 py-3">
                                하차방식${c(this,f,K).call(this,"palletMethod")}
                            </button>
                        </th>
                        <th scope="col" class="px-3 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style="width: 5%;">하차위치</th>
                        <th scope="col" class="px-3 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style="width: 22%;">주소</th>
                        <th scope="col" class="px-3 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style="width: 7%;">좌표</th>
                        <th scope="col" class="px-3 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style="width: 5%;">반경(m)</th>
                        <th scope="col" class="px-3 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style="width: 7%;">연락처</th>
                        <th scope="col" class="px-3 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style="width: 10%;">배송 불가</th>
                        <th scope="col" class="p-0 text-xs text-gray-500 dark:text-gray-300" style="width: 10%;">
                            <button data-action="sort-agencies" data-key="courseIds" class="${t} px-3 py-3">
                                코스${c(this,f,K).call(this,"courseIds")}
                            </button>
                        </th>
                        <th scope="col" class="px-3 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider" style="width: 4%;">액션</th>
                    </tr>
                </thead>
                <tbody id="agencies-list-desktop" class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    ${c(this,f,ve).call(this,e)}
                </tbody>
            </table>
        `},ve=function(e){let t="";return App.state.editingAgencyId==="new"&&(t+=`<tr><td colspan="12">${c(this,f,X).call(this,null,!0)}</td></tr>`),t+=e.map(a=>App.state.editingAgencyId===a.id?`<tr><td colspan="12">${c(this,f,X).call(this,a,!0)}</td></tr>`:c(this,f,gt).call(this,a)).join(""),e.length===0&&App.state.editingAgencyId!=="new"&&(t+='<tr><td colspan="12" class="px-6 py-4 text-center text-gray-500 dark:text-gray-400">표시할 대리점이 없습니다.</td></tr>'),t},gt=function(e){const t="px-3 py-2 text-sm text-gray-700 dark:text-gray-300 align-top",a=c(this,f,we).call(this,e),s=`
            <tr data-agency-id="${e.id}" class="${a}">
                <td class="${t} text-center">${e.priority}</td>
                <td class="${t} font-medium text-gray-900 dark:text-gray-100 break-words">${e.name}</td>
                <td class="${t}">${e.type}</td>
                <td class="${t}">${e.palletMethod==="forklift"?"지게차":"수작업"}</td>
                <td class="${t}">${e.unloadingDoor==="side"?"옆문":"뒷문"}</td>
                <td class="${t} break-words">${e.address}</td>
                <td class="${t} break-words text-xs">${e.latitude&&e.longitude?`${e.latitude},<br>${e.longitude}`:"-"}</td>
                <td class="${t} text-center">${e.geofenceRadius||20}</td>
                <td class="${t} break-words">${e.phone}</td>
                <td class="${t} break-words">${e.unavailableTimes}</td>
                <td class="${t}">${c(this,f,J).call(this,e)}</td>
                <td class="px-3 py-2 text-sm space-x-2 align-top">
                    <button data-action="start-edit-agency-inline" 
                            class="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium" 
                            ${App.state.editingAgencyId!==null?"disabled":""}>
                        수정
                    </button>
                    <button data-action="delete-agency" 
                            class="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300" 
                            ${App.state.editingAgencyId!==null?"disabled":""}>
                        삭제
                    </button>
                </td>
            </tr>
        `,r=e.memo&&e.memo.trim().length>0,i=e.memoPhotos&&e.memoPhotos.length>0,n=r||i?`
            <tr data-agency-memo-id="${e.id}" class="${a} border-b border-gray-200 dark:border-gray-700">
                <td colspan="12" class="px-6 py-3 text-sm">
                    <div class="font-bold text-gray-700 dark:text-gray-300">메모:</div>
                    ${r?`<div class="whitespace-pre-wrap pl-2 text-gray-800 dark:text-gray-200">${e.memo}</div>`:""}
                    ${i?`
                        <div class="mt-2 flex gap-2 overflow-x-auto pb-2">
                            ${e.memoPhotos.map(l=>`
                                <img src="${l.data}" data-action="open-image-viewer" class="h-20 w-20 object-cover rounded border border-gray-300 dark:border-gray-600 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity" alt="메모 사진">
                            `).join("")}
                        </div>
                    `:""}
                </td>
            </tr>
        `:"";return s+n},X=function(e,t){const a=t?App.state.editingAgencyData:e,s="w-full bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded p-1 text-sm";if(t)return`
                <div data-editing-row="true" class="p-4 border rounded-lg shadow-md ${c(this,f,pt).call(this,a.type)} space-y-2">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="font-bold text-xs">우선순위</label>
                            <input type="number" name="priority" value="${a.priority||"99"}" class="${s}" min="1">
                        </div>
                        <div>
                            <label class="font-bold text-xs">대리점명*</label>
                            <input type="text" name="name" value="${a.name||""}" class="${s}" required>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="font-bold text-xs">구분</label>
                            <select name="type" class="${s}">
                                <option value="일반" ${a.type==="일반"?"selected":""}>일반</option>
                                <option value="중장거리" ${a.type==="중장거리"?"selected":""}>중장거리</option>
                                <option value="초장거리" ${a.type==="초장거리"?"selected":""}>초장거리</option>
                            </select>
                        </div>
                        <div>
                            <label class="font-bold text-xs">파레트 하차방법</label>
                            <select name="palletMethod" class="${s}">
                                <option value="manual" ${a.palletMethod==="manual"?"selected":""}>수작업</option>
                                <option value="forklift" ${a.palletMethod==="forklift"?"selected":""}>지게차</option>
                            </select>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="font-bold text-xs">하차시 문위치</label>
                            <select name="unloadingDoor" class="${s}">
                                <option value="rear" ${a.unloadingDoor==="rear"?"selected":""}>뒷문</option>
                                <option value="side" ${a.unloadingDoor==="side"?"selected":""}>옆문</option>
                            </select>
                        </div>
                        <label class="flex items-center gap-2 text-xs font-bold">
                            <input type="checkbox" name="palletSlipIssued" ${a.palletSlipIssued===!0||a.palletSlipIssued==="true"||a.palletSlipIssued==="on"?"checked":""} class="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500">
                            파레트 이동전표 발행
                        </label>
                    </div>
                    <div>
                        <label class="font-bold text-xs">주소</label>
                        <div class="flex gap-1">
                            <input type="text" name="address" value="${a.address||""}" class="flex-grow bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded p-1 text-sm" onblur="App.actions.findCoordinates(event, this)">
                            <button data-action="find-coordinates" class="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 whitespace-nowrap flex-shrink-0" title="주소로 좌표 재검색">재검색</button>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="font-bold text-xs">연락처</label>
                            <input type="tel" name="phone" value="${a.phone||""}" class="${s}">
                        </div>
                        <div>
                            <label class="font-bold text-xs">지오펜스 반경 (m)</label>
                            <input type="number" name="geofenceRadius" value="${a.geofenceRadius||"20"}" class="${s}" placeholder="기본: 20">
                            <div class="flex gap-1 mt-1">
                                <button type="button" onclick="const input = this.closest('[data-editing-row]').querySelector('[name=geofenceRadius]'); input.value=20; input.dispatchEvent(new Event('input', { bubbles: true }));" class="flex-1 px-1 py-0.5 text-xs bg-gray-200 hover:bg-gray-300 dark:bg-gray-500 dark:hover:bg-gray-400 rounded">일반(20)</button>
                                <button type="button" onclick="const input = this.closest('[data-editing-row]').querySelector('[name=geofenceRadius]'); input.value=150; input.dispatchEvent(new Event('input', { bubbles: true }));" class="flex-1 px-1 py-0.5 text-xs bg-gray-200 hover:bg-gray-300 dark:bg-gray-500 dark:hover:bg-gray-400 rounded">대형(150)</button>
                                <button type="button" onclick="const input = this.closest('[data-editing-row]').querySelector('[name=geofenceRadius]'); input.value=300; input.dispatchEvent(new Event('input', { bubbles: true }));" class="flex-1 px-1 py-0.5 text-xs bg-gray-200 hover:bg-gray-300 dark:bg-gray-500 dark:hover:bg-gray-400 rounded">물류(300)</button>
                            </div>
                        </div>
                    </div>
                    <div>
                        <label class="font-bold text-xs">메모</label>
                        <textarea name="memo" class="${s}" rows="2">${a.memo||""}</textarea>
                    </div>
                    <div>
                        <label class="font-bold text-xs">배송 불가 시간</label>
                        <input type="text" name="unavailableTimes" value="${a.unavailableTimes||""}" class="${s}" placeholder="예: 12:00-13:00, 15:00-16:00">
                    </div>
                    <div>
                        <label class="font-bold text-xs">코스</label>
                        ${c(this,f,ut).call(this)}
                    </div>
                    <div class="flex justify-end space-x-2 pt-2">
                        <button data-action="save-agency-inline" class="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 font-medium">저장</button>
                        <button data-action="cancel-edit-agency-inline" class="text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-gray-100">취소</button>
                    </div>
                </div>
            `;{const r=c(this,f,we).call(this,e);return`
                <div data-agency-id="${e.id}" class="p-4 border rounded-lg shadow-md ${r} space-y-2 text-sm">
                    <div class="flex justify-between items-start">
                        <div class="font-bold text-base text-gray-800 dark:text-gray-100">
                            ${e.name} 
                            <span class="text-xs font-normal text-gray-500 dark:text-gray-400">
                                (${e.type}, 우선순위: ${e.priority})
                            </span>
                        </div>
                        <div class="flex space-x-2 flex-shrink-0">
                            <button data-action="start-edit-agency-inline" 
                                    class="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium" 
                                    ${App.state.editingAgencyId!==null?"disabled":""}>
                                수정
                            </button>
                            <button data-action="delete-agency" 
                                    class="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300" 
                                    ${App.state.editingAgencyId!==null?"disabled":""}>
                                삭제
                            </button>
                        </div>
                    </div>
                    <p><span class="font-semibold w-24 inline-block">주소:</span> ${e.address||"-"}</p>
                    <p><span class="font-semibold w-24 inline-block">연락처:</span> ${e.phone||"-"}</p>
                    <p><span class="font-semibold w-24 inline-block">좌표:</span> ${e.latitude&&e.longitude?`${e.latitude}, ${e.longitude}`:"-"}</p>
                    <p><span class="font-semibold w-24 inline-block">반경:</span> ${e.geofenceRadius||20}m</p>
                    ${e.memo||e.memoPhotos&&e.memoPhotos.length>0?`
                        <div class="p-2 mt-2 rounded bg-gray-100 dark:bg-gray-700/50">
                            <p class="font-semibold">메모:</p>
                            ${e.memo?`<p class="pl-2 text-gray-800 dark:text-gray-200 whitespace-pre-wrap">${e.memo}</p>`:""}
                            ${e.memoPhotos&&e.memoPhotos.length>0?`
                                <div class="mt-2 flex gap-2 overflow-x-auto pb-1">
                                    ${e.memoPhotos.map(i=>`
                                        <img src="${i.data}" data-action="open-image-viewer" class="h-16 w-16 object-cover rounded border border-gray-300 dark:border-gray-600 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity" alt="메모 사진">
                                    `).join("")}
                                </div>
                            `:""}
                        </div>
                    `:""}
                    <p><span class="font-semibold w-24 inline-block">하차방식:</span> ${e.palletMethod==="forklift"?"지게차":"수작업"}</p>
                    <p><span class="font-semibold w-24 inline-block">하차위치:</span> ${e.unloadingDoor==="side"?"옆문":"뒷문"}</p>
                    <p><span class="font-semibold w-24 inline-block">배송불가:</span> ${e.unavailableTimes||"-"}</p>
                    <p><span class="font-semibold w-24 inline-block">코스:</span> ${c(this,f,J).call(this,e)}</p>
                </div>
            `}},ut=function(){return`
            <div class="border rounded-md bg-white dark:bg-gray-700">
                <div class="p-2 border-b border-gray-200 dark:border-gray-500">
                    <input type="text" id="agency-course-search" 
                           placeholder="코스 검색 (초성)" 
                           value="${App.state.agencyCourseSearchQuery}" 
                           class="w-full text-sm p-1.5 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 focus:ring-indigo-500 focus:border-indigo-500">
                </div>
                <div class="p-2 border-b border-gray-200 dark:border-gray-500">
                    <p class="mb-1 text-xs font-semibold text-gray-600 dark:text-gray-300">
                        현재 소속 코스 (${c(this,f,q).call(this).length})
                    </p>
                    <div id="agency-current-course-list" class="grid grid-cols-2 gap-x-4 gap-y-2">
                        ${c(this,f,ie).call(this)}
                    </div>
                </div>
                <p class="px-2 pt-2 text-xs font-semibold text-gray-600 dark:text-gray-300">전체 코스</p>
                <div id="agency-course-selector-list" class="p-2 grid grid-cols-2 gap-x-4 gap-y-2 max-h-48 overflow-y-auto">
                    ${c(this,f,re).call(this)}
                </div>
            </div>
        `},re=function(){const e=App.state.agencyCourseSearchQuery,t=new Set(c(this,f,q).call(this).map(s=>Number(s.id))),a=App.state.courses.filter(s=>!t.has(Number(s.id))&&App.utils.matchText(s.name,e)).sort((s,r)=>s.name.localeCompare(r.name,"ko-KR"));return a.length===0?App.state.courses.length===0?'<span class="text-xs text-gray-500 p-1 block col-span-2">등록된 코스 없음</span>':`<span class="text-xs text-gray-500 p-1 block col-span-2">${e?"검색 결과 없음":"추가할 코스 없음"}</span>`:a.map(s=>c(this,f,fe).call(this,s)).join("")},q=function(){var t;const e=new Set((((t=App.state.editingAgencyData)==null?void 0:t.courseIds)||[]).map(Number));return App.state.courses.filter(a=>e.has(Number(a.id))).sort((a,s)=>a.name.localeCompare(s.name,"ko-KR"))},ie=function(){const e=c(this,f,q).call(this);return e.length===0?'<span class="text-xs text-gray-500 p-1 block col-span-2">소속된 코스가 없습니다.</span>':e.map(t=>c(this,f,fe).call(this,t)).join("")},fe=function(e){var a;const t=(((a=App.state.editingAgencyData)==null?void 0:a.courseIds)||[]).some(s=>Number(s)===Number(e.id));return`
            <label class="flex items-center space-x-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-500 rounded px-1 py-1 cursor-pointer">
                <input type="checkbox" name="courseIds" value="${e.id}" 
                       ${t?"checked":""} 
                       class="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600">
                <span>${e.name}</span>
            </label>
        `},oe=function(){let e=App.state.agencies.filter(r=>!r.isDeleted);const t=App.state.agencySettingsSearchQuery;if(t&&t.trim()!==""){const r=t.toLowerCase();e=e.filter(i=>{const n=App.utils.matchText(i.name,r),l=c(this,f,J).call(this,i),d=App.utils.matchText(l,r);return n||d})}const{key:a,order:s}=App.state.agencySort;return[...e].sort((r,i)=>{let n,l;a==="courseIds"?(n=c(this,f,J).call(this,r),l=c(this,f,J).call(this,i)):(n=r[a],l=i[a]);let d=0;return a==="priority"?(n=n??(a==="priority"?99:100),l=l??(a==="priority"?99:100),d=n-l):d=String(n||"").localeCompare(String(l||""),"ko-KR"),s==="asc"?d:-d})},J=function(e){return!e||!e.courseIds||e.courseIds.length===0?"미지정":e.courseIds.map(t=>{var a;return(a=App.state.cache.coursesMap.get(t))==null?void 0:a.name}).filter(Boolean).join(", ")},we=function(e){if(!e)return"";switch(e.type){case"중장거리":return"bg-yellow-50 dark:bg-yellow-900/40";case"초장거리":return"bg-red-50 dark:bg-red-900/40";default:return""}},pt=function(e){switch(e){case"중장거리":return"bg-yellow-100 dark:bg-yellow-800/50";case"초장거리":return"bg-red-100 dark:bg-red-800/50";default:return"bg-indigo-50 dark:bg-indigo-900/50"}},K=function(e){return App.state.agencySort.key!==e?"":App.state.agencySort.order==="asc"?" ▲":" ▼"},O(_e,f);var A,ke,mt,Se,ht,Z,ne,ee;class Ee{static render(){const e=g.state.editingCourseId!==null;return`
            <div class="space-y-4">
                <div class="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div class="w-full sm:w-auto">
                        <label for="course-settings-search" class="sr-only">코스 검색</label>
                        <input type="text" id="course-settings-search" 
                               placeholder="코스 이름 검색..." 
                               value="${g.state.courseSettingsSearchQuery||""}" 
                               class="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2 rounded text-sm w-full sm:w-48">
                    </div>
                    <div class="w-full sm:w-auto flex justify-end">
                        <button data-action="add-new-course-row" 
                                class="bg-indigo-600 text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed w-full sm:w-auto" 
                                ${e?"disabled":""}>
                            코스 추가
                        </button>
                    </div>
                </div>

                <div id="courses-list-mobile" class="md:hidden space-y-4">
                    ${c(this,A,ke).call(this)}
                </div>

                <div class="hidden md:block overflow-x-auto shadow border-b border-gray-200 dark:border-gray-700 sm:rounded-lg">
                    ${c(this,A,mt).call(this)}
                </div>
            </div>
        `}static updateList(){const e=document.getElementById("courses-list-mobile"),t=document.getElementById("courses-list-desktop");e&&(e.innerHTML=c(this,A,ke).call(this)),t&&(t.innerHTML=c(this,A,Se).call(this,c(this,A,ne).call(this)))}}A=new WeakSet,ke=function(){const e=c(this,A,ne).call(this);let t="";return g.state.editingCourseId==="new"&&(t+=c(this,A,Z).call(this,null,!0)),e.length===0&&g.state.editingCourseId!=="new"?`<div class="p-4 text-center text-gray-500 dark:text-gray-400 border rounded-lg dark:border-gray-700">${g.state.courseSettingsSearchQuery?"검색 결과가 없습니다.":"등록된 코스가 없습니다."}</div>`:(t+=e.map(a=>{const s=g.state.editingCourseId===a.id;return c(this,A,Z).call(this,a,s)}).join(""),t)},mt=function(){const e=c(this,A,ne).call(this),t="w-full font-medium uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-indigo-400 rounded";return`
            <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead class="bg-gray-50 dark:bg-gray-700">
                    <tr>
                        <th scope="col" class="p-0 text-xs text-gray-500 dark:text-gray-300">
                            <button data-action="sort-courses" data-key="name" class="${t} px-3 py-3 text-left">
                                코스 이름${c(this,A,ee).call(this,"name")}
                            </button>
                        </th>
                        <th scope="col" class="p-0 text-xs text-gray-500 dark:text-gray-300">
                            <button data-action="sort-courses" data-key="agencyCount" class="${t} px-3 py-3 text-center">
                                소속 대리점 수${c(this,A,ee).call(this,"agencyCount")}
                            </button>
                        </th>
                        <th scope="col" class="p-0 text-xs text-gray-500 dark:text-gray-300">
                            <button data-action="sort-courses" data-key="midRangeMinStops" class="${t} px-3 py-3 text-center">
                                중장거리 기준${c(this,A,ee).call(this,"midRangeMinStops")}
                            </button>
                        </th>
                        <th scope="col" class="p-0 text-xs text-gray-500 dark:text-gray-300">
                            <button data-action="sort-courses" data-key="longRangeMinStops" class="${t} px-3 py-3 text-center">
                                초장거리 기준${c(this,A,ee).call(this,"longRangeMinStops")}
                            </button>
                        </th>
                        <th scope="col" class="px-3 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">액션</th>
                    </tr>
                </thead>
                <tbody id="courses-list-desktop" class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    ${c(this,A,Se).call(this,e)}
                </tbody>
            </table>
        `},Se=function(e){let t="";if(g.state.editingCourseId==="new"&&(t+=`<tr><td colspan="5">${c(this,A,Z).call(this,null,!0)}</td></tr>`),t+=e.map(a=>g.state.editingCourseId===a.id?`<tr><td colspan="5">${c(this,A,Z).call(this,a,!0)}</td></tr>`:c(this,A,ht).call(this,a)).join(""),e.length===0&&g.state.editingCourseId!=="new"){const a=g.state.courseSettingsSearchQuery?"검색 결과가 없습니다.":"등록된 코스가 없습니다.";t+=`<tr><td colspan="5" class="px-6 py-4 text-center text-gray-500 dark:text-gray-400">${a}</td></tr>`}return t},ht=function(e){const t="px-3 py-2 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300",a=g.state.editingCourseId!==null,s=`
            <tr data-course-id="${e.id}">
                <td class="${t} font-medium text-gray-900 dark:text-gray-100">${e.name}</td>
                <td class="${t} text-center">${e.agencyCount}</td>
                <td class="${t} text-center">${e.midRangeMinStops?`${e.midRangeMinStops}곳+`:"-"}</td>
                <td class="${t} text-center">${e.longRangeMinStops?`${e.longRangeMinStops}곳+`:"-"}</td>
                <td class="px-3 py-2 whitespace-nowrap text-sm space-x-2">
                    <button data-action="start-edit-course-inline" 
                            class="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium" 
                            ${a?"disabled":""}>
                        수정
                    </button>
                    <button data-action="delete-course" 
                            class="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300" 
                            ${a?"disabled":""}>
                        삭제
                    </button>
                </td>
            </tr>
        `,r=e.memo?`
            <tr class="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
                <td colspan="5" class="px-3 py-2 text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                    <span class="font-bold mr-2">메모:</span>${e.memo}
                </td>
            </tr>
        `:"";return s+r},Z=function(e,t){const a=t?g.state.editingCourseData:e,s=t?"—":e.agencyCount,r="w-full bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded p-1 text-sm";return t?`
                <div data-editing-course-row="true" class="bg-indigo-50 dark:bg-indigo-900/50 p-4 border rounded-lg shadow-md space-y-2">
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label class="font-bold text-xs">코스 이름*</label>
                            <input type="text" name="name" value="${a.name}" class="${r}" required>
                        </div>
                        <div>
                            <label class="font-bold text-xs">중장거리 기준 대리점 수</label>
                            <input type="number" name="midRangeMinStops" value="${a.midRangeMinStops??""}" class="${r}" min="1" placeholder="">
                        </div>
                        <div>
                            <label class="font-bold text-xs">초장거리 기준 대리점 수</label>
                            <input type="number" name="longRangeMinStops" value="${a.longRangeMinStops??""}" class="${r}" min="1" placeholder="">
                        </div>
                    </div>
                    <div>
                        <label class="font-bold text-xs">메모</label>
                        <textarea name="memo" class="${r}" rows="2" placeholder="메모 입력">${a.memo??""}</textarea>
                    </div>
                    <p class="text-sm text-gray-500 dark:text-gray-400">소속 대리점 수: ${s}</p>
                    <div class="flex justify-end space-x-2 pt-2">
                        <button data-action="save-course-inline" class="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 font-medium">저장</button>
                        <button data-action="cancel-edit-course-inline" class="text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-gray-100">취소</button>
                    </div>
                </div>
            `:`
                <div data-course-id="${e.id}" class="bg-white dark:bg-gray-800 p-4 border rounded-lg shadow-md flex justify-between items-center">
                    <div class="space-y-1">
                        <p class="font-medium text-gray-900 dark:text-gray-100">${e.name}</p>
                        <p class="text-sm text-gray-500 dark:text-gray-400">소속 대리점 수: ${s}</p>
                        <p class="text-sm text-gray-500 dark:text-gray-400">중장거리 기준: ${e.midRangeMinStops?`${e.midRangeMinStops}곳 이상`:"미설정"}</p>
                        <p class="text-sm text-gray-500 dark:text-gray-400">초장거리 기준: ${e.longRangeMinStops?`${e.longRangeMinStops}곳 이상`:"미설정"}</p>
                        ${e.memo?`<p class="text-sm text-gray-500 dark:text-gray-400 whitespace-pre-wrap">메모: ${e.memo}</p>`:""}
                    </div>
                    <div class="space-x-2 flex-shrink-0">
                        <button data-action="start-edit-course-inline" 
                                class="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium" 
                                ${g.state.editingCourseId!==null?"disabled":""}>
                            수정
                        </button>
                        <button data-action="delete-course" 
                                class="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300" 
                                ${g.state.editingCourseId!==null?"disabled":""}>
                            삭제
                        </button>
                    </div>
                </div>
            `},ne=function(){let e=g.state.courses;const t=g.state.courseSettingsSearchQuery;t&&t.trim()!==""&&(e=e.filter(i=>g.utils.matchText(i.name,t)));const a=e.map(i=>({...i,agencyCount:g.state.agencies.filter(n=>!n.isDeleted&&(n.courseIds||[]).includes(i.id)).length})),{key:s,order:r}=g.state.courseSort;return a.sort((i,n)=>{const l=i[s],d=n[s];let m=0;return s==="agencyCount"||s==="midRangeMinStops"||s==="longRangeMinStops"?m=(l??1/0)-(d??1/0):m=String(l||"").localeCompare(String(d||""),"ko-KR"),r==="asc"?m:-m})},ee=function(e){return g.state.courseSort.key!==e?"":g.state.courseSort.order==="asc"?" ▲":" ▼"},O(Ee,A);var j,$e,bt,yt;class Le{static render(){return`
            <div class="space-y-4">
                <h3 class="text-lg font-bold">배송기사 관리</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400 -mt-2">
                    휴차표 분석 기능에서 사용될 기사 이름을 관리합니다. PDF 파일의 '기사명'과 정확히 일치해야 합니다.
                </p>
                
                <!-- 새 기사 추가 폼 -->
                <form data-action="add-driver" class="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-md">
                    <label for="new-driver-name" class="sr-only">새 기사 이름</label>
                    <input type="text" id="new-driver-name" name="name" placeholder="새 기사 이름" required
                           class="flex-grow p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800">
                    <button type="submit" class="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600">추가</button>
                </form>
                
                <!-- 기사 목록 -->
                <div class="border border-gray-200 dark:border-gray-700 rounded-md">
                    <table class="w-full text-sm text-left">
                        <thead class="bg-gray-50 dark:bg-gray-700/50">
                            <tr>
                                <th class="p-3">이름</th>
                                <th class="p-3 text-right">작업</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${c(this,j,$e).call(this)}
                        </tbody>
                    </table>
                </div>
            </div>
        `}static updateList(){const e=document.querySelector("#settings-content tbody");e&&(e.innerHTML=c(this,j,$e).call(this))}}j=new WeakSet,$e=function(){return App.state.drivers.length===0?`
                <tr>
                    <td colspan="2" class="p-4 text-center text-gray-500 dark:text-gray-400">
                        등록된 배송기사가 없습니다.
                    </td>
                </tr>
            `:App.state.drivers.map(e=>App.state.editingDriverId===e.id?c(this,j,bt).call(this,e):c(this,j,yt).call(this,e)).join("")},bt=function(e){return`
            <tr class="border-t border-gray-200 dark:border-gray-700">
                <td class="p-2" colspan="2">
                    <form data-action="save-driver" data-driver-id="${e.id}" class="flex items-center gap-2">
                        <label for="edit-driver-name-${e.id}" class="sr-only">기사 이름 수정</label>
                        <input type="text" id="edit-driver-name-${e.id}" name="name" 
                               value="${App.state.editingDriverData.name}" required
                               class="flex-grow p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800">
                        <button type="submit" class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-xs">저장</button>
                        <button type="button" data-action="cancel-edit-driver" 
                                class="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 text-xs">취소</button>
                    </form>
                </td>
            </tr>
        `},yt=function(e){return`
            <tr class="border-t border-gray-200 dark:border-gray-700">
                <td class="p-3">${e.name}</td>
                <td class="p-3 text-right space-x-2">
                    <button data-action="edit-driver" data-driver-id="${e.id}" 
                            class="text-indigo-600 dark:text-indigo-400 hover:underline text-xs">수정</button>
                    <button data-action="request-delete-driver" data-driver-id="${e.id}" 
                            class="text-red-600 dark:text-red-400 hover:underline text-xs">삭제</button>
                </td>
            </tr>
        `},O(Le,j);var L,xt,vt,ft,wt,kt,St;class Re{static render(){return`
            ${c(this,L,xt).call(this)}
            ${c(this,L,vt).call(this)}
            ${c(this,L,ft).call(this)}
            ${c(this,L,wt).call(this)}
            ${c(this,L,kt).call(this)}
            ${c(this,L,St).call(this)}
        `}static updateGlobalFontSizeDisplay(){const e=document.getElementById("global-font-size-display");e&&(e.textContent=`${g.services.storage.normalizeGlobalFontSize(g.state.globalFontSize)}%`)}}L=new WeakSet,xt=function(){const e=g.state.isSupabaseEnabled,t=g.state.currentUser!==null;return`
            <div class="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg shadow-inner space-y-4">
                <h3 class="text-lg font-bold">데이터 백업/복원</h3>
                <p class="text-xs text-gray-500 dark:text-gray-400">
                    ${t&&e?"로그인 사용자: 클라우드에 백업/복원합니다.":"비로그인 사용자: JSON 파일로 백업/복원합니다."}
                </p>
                
                <div class="space-y-2">
                    <button data-action="backup-data" class="w-full bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600">데이터 백업</button>
                    <button data-action="restore-data" class="w-full bg-green-500 text-white px-4 py-2 rounded text-sm hover:bg-green-600">데이터 복원</button>
                </div>

                <div class="border-t border-gray-200 dark:border-gray-700 pt-3 space-y-3">
                    <h4 class="text-sm font-semibold">자동 백업</h4>
                    <label class="flex items-center justify-between gap-3 text-sm">
                        <span>자동 백업 사용</span>
                        <input type="checkbox" data-action="toggle-auto-backup" ${g.state.isAutoBackupEnabled?"checked":""}>
                    </label>
                    <label for="auto-backup-trigger" class="block text-xs text-gray-600 dark:text-gray-400">자동 백업 시점</label>
                    <select id="auto-backup-trigger" data-action="set-auto-backup-trigger"
                            class="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md p-2 text-sm"
                            ${g.state.isAutoBackupEnabled?"":"disabled"}>
                        <option value="daily" ${g.state.autoBackupTrigger==="daily"?"selected":""}>매일 앱을 열 때</option>
                        <option value="onComplete" ${g.state.autoBackupTrigger==="onComplete"?"selected":""}>스케줄 완료 시</option>
                        <option value="onSave" ${g.state.autoBackupTrigger==="onSave"?"selected":""}>스케줄 저장 후</option>
                    </select>
                    <p class="text-xs text-amber-700 dark:text-amber-300">자동 백업은 클라우드 보관이 아니라 JSON 파일 다운로드입니다. 브라우저 다운로드 설정에 따라 자동 저장이 제한될 수 있습니다.</p>
                </div>
                
                ${t&&e?`
                    <p class="text-xs text-gray-400 dark:text-gray-500 mt-2">※ 클라우드 동기화가 활성화되어 있습니다. 개정(revision) 관리 기능도 사용할 수 있습니다.</p>
                `:""}
            </div>
        `},vt=function(){return`
            <div class="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg shadow-inner space-y-4">
                <h3 class="text-lg font-bold">자동화 설정</h3>
                <p class="text-xs text-gray-500 dark:text-gray-400">GPS 기록은 위치 권한과 HTTPS가 필요합니다. 브라우저나 운영체제가 앱을 백그라운드에서 중지하면 기록이 멈출 수 있으므로, 기록 중에는 앱을 열어 두세요.</p>

                <div class="flex items-center justify-between">
                    <div>
                        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">GPS 자동 기록:</span>
                        <span class="ml-2 text-xs ${g.state.isGpsAutoRecordEnabled?"text-green-600 dark:text-green-400":"text-gray-500 dark:text-gray-400"}">
                            ${g.state.isGpsAutoRecordEnabled?"활성화됨":"비활성화"}
                        </span>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="gps-auto-record-toggle" data-action="toggle-gps-auto-record" class="sr-only peer" ${g.state.isGpsAutoRecordEnabled?"checked":""}>
                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                </div>

                <div class="flex items-center justify-between">
                    <div>
                        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">출발 시 문자 앱 열기:</span>
                        <span class="ml-2 text-xs ${g.state.isAutoSmsOnDepartureEnabled?"text-green-600 dark:text-green-400":"text-gray-500 dark:text-gray-400"}">
                            ${g.state.isAutoSmsOnDepartureEnabled?"활성화됨":"비활성화"}
                        </span>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="auto-sms-departure-toggle" data-action="toggle-auto-sms-on-departure" class="sr-only peer" ${g.state.isAutoSmsOnDepartureEnabled?"checked":""}>
                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                </div>
                <p class="text-xs text-gray-500 dark:text-gray-400">출발 기록 시 문자 앱에 수신자와 내용을 채워 엽니다. 실제 발송은 문자 앱에서 직접 완료해야 합니다.</p>

                <div class="flex items-center justify-between">
                    <div>
                        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">도착 5분 후 자동 길안내:</span>
                        <span class="ml-2 text-xs ${g.state.isAutoNavigationOnDepartureEnabled?"text-green-600 dark:text-green-400":"text-gray-500 dark:text-gray-400"}">
                            ${g.state.isAutoNavigationOnDepartureEnabled?"활성화됨":"비활성화"}
                        </span>
                        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">GPS 도착 기록 5분 후 다음 대리점으로 길안내합니다. 마지막 대리점은 GPS 출발 기록 시 공장 복귀를 안내합니다. 문자 앱 열기와는 별도로 동작하며 GPS 자동 기록과 기본 길안내 앱 설정이 필요합니다.</p>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="auto-navigation-departure-toggle" data-action="toggle-auto-navigation-on-departure" class="sr-only peer" ${g.state.isAutoNavigationOnDepartureEnabled?"checked":""}>
                        <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                </div>
            </div>
        `},ft=function(){return`
            <div class="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg shadow-inner space-y-3">
                <h3 class="text-lg font-bold">내비게이션 앱 설정</h3>
                <label for="preferred-nav-app" class="block text-sm font-medium text-gray-700 dark:text-gray-300">기본 길안내 앱</label>
                <select id="preferred-nav-app" class="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md shadow-sm p-2 text-sm text-gray-900 dark:text-gray-200">
                    <option value="prompt" ${!g.state.preferredNavApp||g.state.preferredNavApp==="prompt"?"selected":""}>앱 선택창 표시</option>
                    <option value="kakao-map" ${g.state.preferredNavApp==="kakao-map"?"selected":""}>카카오맵</option>
                    <option value="kakao-navi" ${g.state.preferredNavApp==="kakao-navi"?"selected":""}>카카오내비</option>
                    <option value="naver-map" ${g.state.preferredNavApp==="naver-map"?"selected":""}>네이버지도</option>
                    <option value="tmap" ${g.state.preferredNavApp==="tmap"?"selected":""}>TMAP</option>
                    <option value="atlan" ${g.state.preferredNavApp==="atlan"?"selected":""}>아틀란</option>
                </select>
                <p class="text-xs text-gray-500 dark:text-gray-400">자동 길안내를 사용하려면 기본 앱을 선택하세요.</p>
            </div>
        `},wt=function(){return`
            <div class="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg shadow-inner space-y-4">
                <h3 class="text-lg font-bold">앱 업데이트</h3>
                <p class="text-xs text-gray-500 dark:text-gray-400">새로운 버전이 있는지 확인하거나, 앱을 강제로 새로고침하여 최신 상태를 반영합니다.</p>
                
                <div class="flex space-x-2">
                    <button data-action="check-for-update" 
                            class="bg-teal-500 text-white px-4 py-2 rounded text-sm hover:bg-teal-600">업데이트 확인</button>
                    <button data-action="update-app" 
                            class="bg-indigo-500 text-white px-4 py-2 rounded text-sm hover:bg-indigo-600">업데이트</button>
                    <p class="text-sm text-gray-600 dark:text-gray-400">
                        현재 버전:
                        <button data-action="show-release-notes" data-action-secondary="increment-admin-click" class="font-bold text-indigo-600 dark:text-indigo-400 hover:underline focus:outline-none">
                            ${g.state.appVersion}
                        </button>
                    </p>
                </div>
            </div>
        `},kt=function(){const e=g.services.storage.normalizeGlobalFontSize(g.state.globalFontSize);return`
            <div class="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg shadow-inner space-y-4">
                <h3 class="text-lg font-bold">폰트 크기 조절</h3>
                <p class="text-xs text-gray-500 dark:text-gray-400">화면 크기에 따라 기본 글꼴이 자동 조절되며, 이 설정으로 전체 크기를 추가 조정합니다.</p>
                
                <div class="flex items-center space-x-4">
                    <button data-action="decrease-global-font-size" class="bg-gray-500 text-white px-4 py-2 rounded text-sm hover:bg-gray-600">-</button>
                    <span id="global-font-size-display" class="text-lg font-bold">${e}%</span>
                    <button data-action="increase-global-font-size" class="bg-gray-500 text-white px-4 py-2 rounded text-sm hover:bg-gray-600">+</button>
                </div>
                
                <input type="range" id="global-font-size-slider" min="80" max="200" value="${e}" 
                       class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700">
            </div>
        `},St=function(){var s;const e=g.state.supabaseUrl&&g.state.supabaseUrl!=="YOUR_SUPABASE_URL"&&g.state.supabaseUrl!=="",t=g.state.currentUser!==null;return`
            <div class="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg shadow-inner space-y-4">
                <h3 class="text-lg font-bold">Supabase 클라우드 동기화</h3>
                <p class="text-xs text-gray-500 dark:text-gray-400">Supabase에 데이터를 저장합니다. 스케줄·차계부는 실시간 구독을 사용하고, 대리점·코스 등 기본 데이터는 앱 실행 및 약 5분 간격으로 동기화합니다.</p>
                <p class="text-xs text-green-600 dark:text-green-400">✅ 기본 설정이 내장되어 있습니다.</p>

                ${g.state.isAdminMode?`
                    <div class="space-y-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                        <p class="text-xs text-orange-600 dark:text-orange-400">🔒 관리자 모드 - 설정 수정 가능</p>
                        <div>
                            <label for="supabase-url" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Supabase URL:</label>
                            <input type="text" id="supabase-url"
                                   value="${g.state.supabaseUrl||""}"
                                   placeholder="https://xyz.supabase.co"
                                   class="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md shadow-sm p-2 text-sm">
                        </div>

                        <div>
                            <label for="supabase-anon-key" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Supabase Anon Key:</label>
                            <input type="password" id="supabase-anon-key"
                                   value="${g.state.supabaseAnonKey||""}"
                                   placeholder="Project Settings > API에서 확인"
                                   class="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md shadow-sm p-2 text-sm">
                        </div>

                        <div class="flex space-x-2">
                            <button data-action="save-supabase-config" class="bg-indigo-600 text-white px-4 py-2 rounded text-sm hover:bg-indigo-700">설정 저장</button>
                            <button data-action="test-supabase-connection" class="bg-gray-500 text-white px-4 py-2 rounded text-sm hover:bg-gray-600">연결 테스트</button>
                            <button data-action="disable-admin-mode" class="bg-red-500 text-white px-4 py-2 rounded text-sm hover:bg-red-600">관리자 모드 종료</button>
                        </div>
                    </div>
                `:""}

                ${e?`
                    <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                        <div class="flex items-center justify-between">
                            <div>
                                <span class="text-sm font-medium text-gray-700 dark:text-gray-300">클라우드 동기화:</span>
                                <span class="ml-2 text-xs ${g.state.isSupabaseEnabled?"text-green-600 dark:text-green-400":"text-gray-500 dark:text-gray-400"}">
                                    ${g.state.isSupabaseEnabled?"활성화됨":"비활성화"}
                                </span>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" id="supabase-toggle" data-action="toggle-supabase" class="sr-only peer" ${g.state.isSupabaseEnabled?"checked":""}>
                                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                            </label>
                        </div>
                    </div>

                    ${g.state.isSupabaseEnabled?`
                        <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                            <h4 class="text-md font-bold mb-2">사용자 인증</h4>
                            ${t?`
                                <div class="flex items-center justify-between">
                                    <div>
                                        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">로그인된 사용자:</span>
                                        <span class="ml-2 text-sm text-gray-600 dark:text-gray-400">${((s=g.state.currentUser)==null?void 0:s.email)||"알 수 없음"}</span>
                                    </div>
                                    <button data-action="supabase-sign-out" class="bg-red-500 text-white px-4 py-2 rounded text-sm hover:bg-red-600">로그아웃</button>
                                </div>
                            `:`
                                <div class="space-y-2">
                                    <div>
                                        <label for="auth-email" class="block text-sm font-medium text-gray-700 dark:text-gray-300">이메일:</label>
                                        <input type="email" id="auth-email"
                                               placeholder="user@example.com"
                                               class="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md shadow-sm p-2 text-sm">
                                    </div>
                                    <div>
                                        <label for="auth-password" class="block text-sm font-medium text-gray-700 dark:text-gray-300">비밀번호:</label>
                                        <input type="password" id="auth-password"
                                               placeholder="비밀번호"
                                               class="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md shadow-sm p-2 text-sm">
                                    </div>
                                    <div class="flex space-x-2">
                                        <button data-action="supabase-sign-in" class="bg-green-500 text-white px-4 py-2 rounded text-sm hover:bg-green-600">로그인</button>
                                        <button data-action="supabase-sign-up" class="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600">회원가입</button>
                                    </div>
                                </div>
                            `}
                        </div>
                    `:""}
                `:""}
            </div>
        `},O(Re,L);class me{static render(){return`
            <div class="space-y-4">
                ${this.renderTabs()}
                <div id="settings-content"></div>
                <div class="mt-8 text-center">
                    <span class="text-xs text-gray-400 dark:text-gray-500">ver ${App.state.appVersion}</span>
                </div>
            </div>
        `}static renderTabs(){return`
            <nav class="flex space-x-1 sm:space-x-2 border-b border-gray-200 dark:border-gray-700" 
                 role="navigation" aria-label="Settings tabs">
                ${[{id:"agencies",name:"대리점"},{id:"courses",name:"코스"},{id:"drivers",name:"배송기사"},{id:"system",name:"시스템"}].map(t=>`
                    <button data-action="switch-settings-tab" 
                            data-tab="${t.id}" 
                            class="flex-1 sm:flex-none px-2 sm:px-4 py-2 rounded-t text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 ${this.getTabClass(t.id)}" 
                            id="${t.id}-tab-btn">
                        ${t.name}
                    </button>
                `).join("")}
            </nav>
        `}static getTabClass(e){return App.state.activeTab===e?"border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400":"text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"}static updateContent(){if(App.state.viewMode!=="settings")return;const e=document.getElementById("settings-content");if(!e)return;let t="";switch(App.state.activeTab){case"agencies":t=_e.render();break;case"courses":t=Ee.render();break;case"drivers":t=Le.render();break;case"system":t=Re.render();break}e.innerHTML=t}}var G,At,Ct,Mt;class $t{static render(){const e=g.state.historySelectedMonth,t=c(this,G,At).call(this),a=c(this,G,Ct).call(this);return`
            <div class="p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
                <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">과거 기록</h2>

                <!-- 검색 및 월 선택 필터 -->
                <div class="mb-6 flex flex-col sm:flex-row gap-3 items-center">
                    <!-- 월 선택 드롭다운 -->
                    <div class="w-full sm:w-auto flex-shrink-0">
                        <label for="history-month-select" class="sr-only">월 선택</label>
                        <select id="history-month-select" data-action="filter-history-by-month"
                                class="block w-full sm:w-40 p-2.5 text-sm text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-indigo-500 focus:border-indigo-500">
                            <option value="">전체</option>
                            ${t.map(s=>`
                                <option value="${s}" ${e===s?"selected":""}>${s.replace("-","년 ")}월</option>
                            `).join("")}
                        </select>
                    </div>

                    <!-- 통합 검색창 -->
                    <div class="relative flex-grow">
                        <!-- 돋보기 아이콘 -->
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        
                        <!-- 검색 입력창 (엔터키 지원) -->
                        <input type="text"
                               id="history-search-input"
                               value="${g.state.historySearchQuery}"
                               placeholder="코스, 대리점, 특이사항 검색..."
                               class="block w-full pl-10 pr-10 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl leading-5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all shadow-sm">

                        <!-- 검색어가 있을 때만 보여주는 'X' 초기화 버튼 -->
                        ${g.state.historySearchQuery?`
                            <button data-action="clear-history-search"
                                    class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                                    title="검색어 초기화">
                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        `:""}
                    </div>

                    <!-- 검색 실행 버튼 -->
                    <button data-action="search-history"
                            class="flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-bold rounded-xl shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all active:scale-95 sm:w-28">
                        <svg class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        검색
                    </button>
                </div>

                ${this.renderSummaryBox(this.calculateSummary(a),e)}

                <!-- 과거 기록 목록 -->
                <div class="space-y-4 mt-6">
                    ${a.length>0?this.renderHistoryRows(a):`
                        <div class="text-center py-10 text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/30 rounded-lg border border-dashed border-gray-300 dark:border-gray-600">
                            <p class="text-lg font-semibold mb-2">검색 결과가 없습니다.</p>
                            <p>다른 검색어를 입력하거나 월 필터를 변경해보세요.</p>
                        </div>
                    `}
                </div>
                <div class="mt-4 text-center">
                    <span class="text-xs text-gray-400 dark:text-gray-500">ver ${g.state.appVersion}</span>
                </div>
            </div>
        `}static renderHistoryRows(e){return e.map(t=>c(this,G,Mt).call(this,t)).join("")}static calculateSummary(e){return e.reduce((t,a)=>(a.turnCount>1?t.turns++:a.distanceType==="초장거리"?t.longHaul++:a.distanceType==="중장거리"?t.mediumHaul++:t.normal++,t),{normal:0,turns:0,mediumHaul:0,longHaul:0})}static renderSummaryBox(e,t){const a=e.normal+e.turns+e.mediumHaul+e.longHaul;if(a===0)return"";let s;if(t&&t!=="all"){const[r,i]=t.split("-");s=`${r}년 ${parseInt(i,10)}월 요약`}else s="요약";return`
            <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mt-6">
                <h3 class="text-lg font-bold text-gray-800 dark:text-gray-200 mb-2">${s} (총 ${a}건)</h3>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                        <p class="text-sm text-gray-500 dark:text-gray-400">일반</p>
                        <p class="text-2xl font-bold text-gray-900 dark:text-white">${e.normal}</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-500 dark:text-gray-400">2회전</p>
                        <p class="text-2xl font-bold text-blue-600 dark:text-blue-400">${e.turns}</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-500 dark:text-gray-400">중장거리</p>
                        <p class="text-2xl font-bold" style="color: #ca8a04;">${e.mediumHaul}</p>
                    </div>
                    <div>
                        <p class="text-sm text-gray-500 dark:text-gray-400">초장거리</p>
                        <p class="text-2xl font-bold text-red-600 dark:text-red-400">${e.longHaul}</p>
                    </div>
                </div>
            </div>
        `}}G=new WeakSet,At=function(){const e=new Set;return g.state.historySchedules.forEach(t=>{t.date&&e.add(t.date.substring(0,7))}),Array.from(e).sort().reverse()},Ct=function(){const e=(g.state.historySearchQuery||"").toLowerCase(),t=g.state.historySelectedMonth;return g.state.historySchedules.filter(a=>{const s=!t||a.date.startsWith(t),r=g.utils.matchText(a.searchMetadata,e);return s&&r}).sort((a,s)=>s.date.localeCompare(a.date))},Mt=function(e){var m;const t=e.isCompleted?"border-green-400 dark:border-green-600":"border-gray-300 dark:border-gray-600",a=e.isCompleted?"완료됨":"미완료",s=e.isCompleted?"text-green-600 dark:text-green-400":"text-gray-500 dark:text-gray-400",i=(g.state.pendingCorrectionDates||new Set).has(e.date);let n="bg-gray-50 dark:bg-gray-700";e.turnCount>1?n="bg-blue-50 dark:bg-blue-900/30":e.distanceType==="초장거리"?n="bg-red-50 dark:bg-red-900/30":e.distanceType==="중장거리"&&(n="bg-yellow-50 dark:bg-yellow-900/30");const l="#ca8a04",d=e.distanceType==="중장거리"?`background-color: rgba(202, 138, 4, 0.14); border-left-color: ${l}; color: ${l};`:"";return`
            <div class="${n} p-4 rounded-lg shadow-sm border-l-4 ${t}" style="${d}">
                <div class="flex justify-between items-center mb-2">
                    <h3 class="text-xl font-bold text-gray-900 dark:text-white">${e.date}</h3>
                    <div class="flex items-center gap-2">
                        <span class="text-sm font-semibold ${s}">${a}</span>
                        ${i?'<span class="text-orange-500 text-sm font-semibold" title="진행중인 이동시간 기록이 있습니다.">⏱️</span>':""}
                    </div>
                </div>
                <p class="text-gray-700 dark:text-gray-300 mb-1">
                    <span class="font-semibold">코스:</span> ${e.courseNames} 
                    ${e.turnCount>1?`<span class="font-bold text-indigo-500 dark:text-indigo-400">(${e.turnCount}회전)</span>`:""}
                </p>
                <p class="text-gray-700 dark:text-gray-300 mb-3">
                    <span class="font-semibold">대리점:</span> ${e.agencyNames}
                </p>
                ${(m=e.courseNotes)!=null&&m.length?`
                    <div class="mb-4 p-3 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800">
                        <p class="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">당일 코스 특이사항</p>
                        <div class="space-y-2">
                            ${e.courseNotes.map(y=>`
                                <div class="text-sm text-gray-700 dark:text-gray-300">
                                    <span class="block font-semibold">${g.utils.escapeHtml(y.courseName)}</span>
                                    <p class="whitespace-pre-wrap break-words">${g.utils.escapeHtml(y.text)}</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                `:""}
                <div class="flex justify-end space-x-2">
                    <button data-action="view-past" data-date="${e.date}" class="px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 text-sm font-medium">스케줄 보기</button>
                    <button data-action="load-past" data-date="${e.date}" class="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm font-medium">현재 날짜로 불러오기</button>
                    <button data-action="request-delete-history" data-date="${e.date}" class="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 text-sm font-medium">삭제</button>
                </div>
            </div>
        `},O($t,G);class ua{static render(){return`
            <div class="space-y-6 p-4 pb-20">
                <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-100">사용 설명서</h2>
                
                <!-- 목차 -->
                <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                    <h3 class="font-bold mb-2 text-lg text-gray-800 dark:text-gray-100">목차</h3>
                    <ul class="list-disc list-inside space-y-1 text-blue-600 dark:text-blue-400">
                        <li><a href="#section-basic" class="hover:underline">기본 사용법</a></li>
                        <li><a href="#section-tracking" class="hover:underline">이동시간 기록 & GPS</a></li>
                        <li><a href="#section-sms" class="hover:underline">출발 문자 작성</a></li>
                        <li><a href="#section-management" class="hover:underline">대리점 및 코스 관리</a></li>
                        <li><a href="#section-drivers" class="hover:underline">배송기사 관리</a></li>
                        <li><a href="#section-vehicle" class="hover:underline">차계부 관리</a></li>
                        <li><a href="#section-history" class="hover:underline">과거 기록</a></li>
                        <li><a href="#section-message" class="hover:underline">메시지 기능</a></li>
                        <li><a href="#section-backup" class="hover:underline">데이터 백업 및 복원</a></li>
                        <li><a href="#section-cloud" class="hover:underline">클라우드 동기화</a></li>
                    </ul>
                </div>

                <!-- 기본 사용법 -->
                <section id="section-basic" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
                    <h3 class="text-xl font-bold text-indigo-600 dark:text-indigo-400">1. 기본 사용법</h3>
                    <div class="text-gray-700 dark:text-gray-300 space-y-2">
                        <p><strong>스케줄 확인:</strong> 메인 화면 상단의 날짜를 선택하면 해당 날짜의 배송 스케줄을 확인할 수 있습니다. 각 코스별로 대리점 목록, 도착/출발 시간, 작업 시간이 표시됩니다.</p>
                        <p><strong>코스 선택:</strong> '코스 설정' 드롭다운을 통해 오늘 운행할 코스를 선택하거나 해제할 수 있습니다. 선택된 코스의 대리점들만 스케줄 목록에 표시됩니다.</p>
                        <p><strong>순서 변경:</strong> 각 경유지 행의 핸들(점 3개)을 드래그하거나, 모바일에서 경유지 이름을 길게 눌러 순서를 변경할 수 있습니다.</p>
                        <p><strong>화면 전환 (모바일):</strong> 모바일 환경에서는 화면을 좌우로 스와이프하여 '스케줄', '파일 분석', '설정' 등 다른 메뉴로 빠르게 이동할 수 있습니다.</p>
                        <p><strong>대리점 선택:</strong> '대리점 선택' 버튼을 눌러 검색을 통해 원하는 대리점을 할당할 수 있습니다. 초성 검색을 지원합니다. (예: 'ㅇㅅ' -> '연세')</p>
                        <p><strong>시간 수동 입력:</strong> '이동', '작업', '도착', '출발' 시간은 직접 클릭하여 수정할 수 있습니다. '이동'과 '작업' 시간은 분 단위 숫자로 입력합니다. 수동으로 입력된 시간은 스케줄 계산에 우선적으로 반영됩니다.</p>
                        <p><strong>코스 특이사항:</strong> 스케줄 화면의 코스별 특이사항 입력란에 그날의 전달사항을 적으면 자동 저장되며, 히스토리 카드와 과거 스케줄 보기에서 확인할 수 있습니다.</p>
                        <p><strong>강제 새로고침:</strong> 화면이 제대로 표시되지 않을 경우, 좌측 상단 모서리의 보이지 않는 버튼을 누르거나 Ctrl+F5를 눌러 앱을 강제로 새로고침할 수 있습니다.</p>
                        <p><strong>수정 잠금:</strong> 스케줄 완료 후에도 우측 상단의 '완료 취소 후 수정' 버튼을 눌러 완료 상태를 해제하고 다시 편집할 수 있습니다. 과거 날짜의 읽기 전용 스케줄은 '수정 잠금 해제'를 눌러 편집할 수 있으며, 해제 상태는 저장됩니다.</p>
                    </div>
                </section>

                <!-- 이동시간 기록 & GPS -->
                <section id="section-tracking" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
                    <h3 class="text-xl font-bold text-indigo-600 dark:text-indigo-400">2. 이동시간 기록 & GPS</h3>
                    <div class="text-gray-700 dark:text-gray-300 space-y-4">
                        <div>
                            <h4 class="font-bold text-lg mb-1">이동시간 기록 모드</h4>
                            <p>
                                각 코스 헤더의 <span class="text-orange-500 font-bold">이동시간 기록</span> 버튼을 누르면 기록 모드가 시작됩니다.
                                이 모드에서는 실제 도착/출발 시간을 기록하여, 향후 배차 시간 계산의 정확도를 높이는 데 사용됩니다.
                            </p>
                            <ol class="list-decimal list-inside mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                                <li>'공장 출발' 버튼을 눌러 시작합니다.</li>
                                <li>각 경유지에 도착하면 '도착' 버튼을, 작업을 마치고 출발할 때 '출발' 버튼을 누릅니다.</li>
                                <li>모든 경유지를 마치고 공장으로 복귀 시 '공장 도착' 버튼을 누르면 기록이 완료되고 평균 시간이 업데이트됩니다.</li>
                                <li class="text-sm text-gray-500 dark:text-gray-400">※ 계획된 순서와 다른 경유지에 먼저 도착하더라도 해당 경유지의 '도착' 버튼을 누르면 순서가 자동 보정되어 기록됩니다.</li>
                            </ol>
                            <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
                                <strong>수동 시간 입력:</strong> 지오펜스 오류나 버튼 누락으로 기록이 누락된 경우, 보정 모드에서 도착/출발 시간 필드를 직접 클릭하여 시간을 입력하거나 수정할 수 있습니다.
                            </p>
                        </div>
                        
                        <div>
                            <h4 class="font-bold text-lg mb-1">GPS 자동 기록</h4>
                            <div class="space-y-1">
                                <p>
                                    시스템 설정에서 <strong>'GPS 자동 기록'</strong>을 활성화하면, 대리점 설정 반경(기본 20m, 대리점별 설정 가능) 진입/이탈 시 자동으로 도착/출발이 기록됩니다.
                                </p>
                                <ul class="list-disc list-inside text-sm ml-4 space-y-1 text-gray-600 dark:text-gray-400">
                                    <li><strong>최초 사용 시:</strong> 브라우저가 위치 정보 접근 권한을 요청합니다. '허용'을 선택해야 기능이 작동합니다.</li>
                                    <li><strong>작동 원리:</strong> 각 대리점의 좌표를 중심으로 설정된 반경에 진입하거나 이탈할 때 자동으로 '도착' 또는 '출발'이 기록됩니다.</li>
                                    <li><strong>주의:</strong> GPS 정확도에 따라 오차가 발생할 수 있습니다. GPS 신호가 약한 곳(지하 주차장 등)에서는 수동 버튼을 함께 사용하는 것을 권장합니다.</li>
                                    <li><strong>백그라운드 제한:</strong> 지원 브라우저에서는 화면 꺼짐 방지를 요청하지만, 화면을 끄거나 앱을 백그라운드로 보내면 브라우저·운영체제가 위치 추적을 중단할 수 있습니다. 기록 중에는 앱을 열어 두세요.</li>
                                </ul>
                            </div>
                        </div>

                        <div>
                            <h4 class="font-bold text-lg mb-1">아산공장 복귀</h4>
                            <p>
                                코스의 마지막 경유지에서 출발하면 '아산공장 복귀' 행이 표시됩니다.
                                여기서 <strong>'길찾기'</strong> 버튼을 눌러 공장까지의 경로를 내비게이션(카카오내비, 네이버지도, TMAP, 아틀란 등)으로 바로 안내받을 수 있습니다.
                            </p>
                        </div>
                    </div>
                </section>

                <!-- 자동 문자 발송 -->
                <section id="section-sms" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
                    <h3 class="text-xl font-bold text-indigo-600 dark:text-indigo-400">3. 출발 문자 작성</h3>
                    <div class="text-gray-700 dark:text-gray-300 space-y-2">
                        <p>'설정 > 시스템'에서 '출발 시 문자 앱 열기'를 활성화하면, 이동시간 기록 중 출발을 기록할 때 다음 대리점으로 보낼 문자를 작성한 상태로 문자 앱을 엽니다. 실제 전송은 문자 앱에서 사용자가 확인하고 보내야 합니다.</p>
                    </div>
                </section>

                <!-- 대리점 및 코스 관리 -->
                <section id="section-management" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
                    <h3 class="text-xl font-bold text-indigo-600 dark:text-indigo-400">4. 대리점 및 코스 관리</h3>
                    <div class="text-gray-700 dark:text-gray-300 space-y-2">
                        <p>
                            <strong>대리점 추가/수정:</strong> 설정 탭 > 대리점 관리에서 대리점을 추가하거나 수정할 수 있습니다.
                        </p>
                        <ul class="list-disc list-inside text-sm ml-2 space-y-1">
                            <li><strong>좌표 입력:</strong> 주소를 입력하고 '재검색'을 누르면 위도/경도가 자동 입력됩니다. (GPS 자동 기록에 필수)</li>
                            <li><strong>지오펜스 반경:</strong> 대리점의 크기에 따라 인식 반경(m)을 개별적으로 설정할 수 있습니다. (기본 20m)</li>
                            <li><strong>코스 설정:</strong> 해당 대리점이 속한 코스를 여러 개 선택할 수 있습니다.</li>
                            <li><strong>우선순위:</strong> 대리점별로 기본 우선순위를 설정할 수 있으며, 코스별로 개별 우선순위도 지정할 수 있습니다.</li>
                        </ul>
                        <p>
                            <strong>메모 및 사진 첨부:</strong> 각 대리점 정보에는 텍스트 메모와 함께 사진을 첨부할 수 있습니다. 스케줄 화면의 말풍선 아이콘을 눌러 확인 및 수정이 가능합니다.
                        </p>
                        <p>
                            <strong>길안내 앱 설정:</strong> '설정 > 시스템'에서 카카오맵, 카카오내비, 네이버지도, TMAP, 아틀란 중 기본 앱을 설정할 수 있습니다.
                        </p>
                        <p>
                            <strong>자동 길안내:</strong> '설정 > 시스템 > 자동화 설정'에서 GPS 자동 기록과 도착 5분 후 자동 길안내를 켜면, 대리점 도착이 GPS로 기록된 뒤 5분 후 다음 대리점 안내를 실행합니다. 마지막 대리점에서는 GPS 출발 기록 시 공장 복귀 안내를 실행합니다. 출발 시 문자 앱 열기를 켜면 다음 대리점으로 출발할 때 문자 앱이 열리고, 실제 전송은 사용자가 직접 확인해야 합니다.
                        </p>
                        <p>
                            <strong>코스 관리:</strong> 설정 탭 > 코스 관리에서 코스를 추가하거나 수정할 수 있습니다. 코스별로 대리점을 그룹화하여 관리할 수 있습니다.
                        </p>
                        <div class="rounded bg-indigo-50 dark:bg-indigo-900/30 p-3 space-y-2">
                            <p><strong>공용 대리점·코스:</strong> 로그인 상태에서 클라우드 연결이 정상이라면 새 대리점이나 코스를 공용 카탈로그에 등록할 수 있습니다. 등록된 항목은 다른 로그인 사용자에게도 동기화됩니다.</p>
                            <ul class="list-disc list-inside text-sm ml-2 space-y-1">
                                <li>같은 항목이 이미 있으면 기존 공용 항목을 사용할 수 있습니다. 이름이 비슷한 항목이 발견되면 별도 등록 여부를 확인합니다.</li>
                                <li>공용 항목을 수정하거나 삭제해도 공용 원본은 바뀌지 않습니다. 수정 내용이나 숨김 처리는 현재 사용자에게만 적용되며, 그 사용자의 다른 기기에도 동기화됩니다.</li>
                                <li>로그아웃 상태이거나 클라우드 연결이 안 되면 새 항목은 공용으로 등록되지 않고 기기에 저장됩니다.</li>
                                <li>기존 개인 항목은 공용 카탈로그로 자동 병합되지 않으므로 비슷한 이름의 항목이 함께 보일 수 있습니다.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <!-- 배송기사 관리 -->
                <section id="section-drivers" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
                    <h3 class="text-xl font-bold text-indigo-600 dark:text-indigo-400">5. 배송기사 관리</h3>
                    <div class="text-gray-700 dark:text-gray-300 space-y-2">
                        <p>
                            <strong>기사 추가/수정:</strong> 설정 탭 > 배송기사에서 기사를 추가하거나 수정할 수 있습니다.
                        </p>
                        <ul class="list-disc list-inside text-sm ml-2 space-y-1">
                            <li><strong>기사 이름:</strong> 기사의 이름을 입력하여 등록합니다.</li>
                            <li><strong>기사 삭제:</strong> 등록된 기사를 삭제할 수 있습니다.</li>
                        </ul>
                        <p>
                            <strong>기사 선택:</strong> 스케줄 화면 상단의 기사 선택 드롭다운을 통해 오늘 운행할 기사를 선택할 수 있습니다.
                        </p>
                    </div>
                </section>

                <!-- 차계부 관리 -->
                <section id="section-vehicle" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
                    <h3 class="text-xl font-bold text-indigo-600 dark:text-indigo-400">6. 차계부 관리</h3>
                    <div class="text-gray-700 dark:text-gray-300 space-y-2">
                        <p>
                            차량의 운행 및 정비 이력을 관리할 수 있습니다.
                        </p>
                        <ul class="list-disc list-inside space-y-2 pl-4">
                            <li><strong>주행 및 주유 기록:</strong> 날짜별 주행거리와 주유량, 리터당 금액을 기록합니다. 주유 합계와 월별 요약 통계, 평균 연비가 자동으로 계산됩니다.</li>
                            <li><strong>정비 기록:</strong> 엔진오일 교환 등 정비 내역과 비용을 기록합니다.</li>
                            <li><strong>정비 주기 알림:</strong> '정비 주기 설정'에서 항목별 교체 주기(km, 개월)를 설정하면, 남은 주기가 15% 이하일 때 프로그레스 바로 확인할 수 있습니다. 주기 초과 시 빨간색(긴급), 주기 임박 시 노란색(주의)으로 표시됩니다.</li>
                            <li><strong>정비 주기 설정:</strong> 기본 정비 항목(엔진오일, 타이어 등)과 사용자 정의 항목의 교체 주기를 설정할 수 있습니다. 섹션 우측 상단의 화살표 버튼으로 접기/펼치기가 가능합니다.</li>
                            <li><strong>정비 항목 관리:</strong> '항목 추가' 버튼으로 사용자 정의 정비 항목을 추가할 수 있으며, 모든 항목(기본 포함)은 삭제 버튼으로 제거할 수 있습니다.</li>
                        </ul>
                    </div>
                </section>

                <!-- 과거 기록 -->
                <section id="section-history" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
                    <h3 class="text-xl font-bold text-indigo-600 dark:text-indigo-400">7. 과거 기록</h3>
                    <div class="text-gray-700 dark:text-gray-300 space-y-2">
                        <p>
                            과거의 스케줄 기록을 조회하고 관리할 수 있습니다.
                        </p>
                        <ul class="list-disc list-inside text-sm ml-2 space-y-1">
                            <li><strong>월 필터:</strong> 특정 월의 기록만 필터링하여 볼 수 있습니다.</li>
                            <li><strong>검색:</strong> 코스, 대리점, 메모와 당일 코스 특이사항으로 검색할 수 있습니다.</li>
                            <li><strong>요약 통계:</strong> 일반, 2회전, 중장거리, 초장거리 운행 횟수를 요약하여 볼 수 있습니다.</li>
                            <li><strong>스케줄 보기:</strong> 과거 날짜의 스케줄을 조회할 수 있습니다.</li>
                            <li><strong>현재 날짜로 불러오기:</strong> 과거 스케줄을 현재 날짜로 복사하여 불러올 수 있습니다.</li>
                            <li><strong>삭제:</strong> 과거 기록을 삭제할 수 있습니다.</li>
                        </ul>
                    </div>
                </section>

                <!-- 메시지 기능 -->
                <section id="section-message" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
                    <h3 class="text-xl font-bold text-indigo-600 dark:text-indigo-400">8. 메시지 기능</h3>
                    <div class="text-gray-700 dark:text-gray-300 space-y-2">
                        <p>
                            배송 관련 메시지를 미리 작성하고 관리할 수 있습니다.
                        </p>
                        <ul class="list-disc list-inside text-sm ml-2 space-y-1">
                            <li><strong>기사 이름:</strong> 스케줄 화면 상단에서 기사 이름을 입력하여 메시지에 포함할 수 있습니다.</li>
                            <li><strong>추가 메시지:</strong> 코스별로 추가 메시지를 입력하여 기본 메시지에 포함할 수 있습니다.</li>
                            <li><strong>메시지 미리보기:</strong> 실제 발송될 메시지를 미리 확인할 수 있습니다.</li>
                            <li><strong>도착 시간 표시:</strong> 메시지에 도착 예정 시간을 포함할지 설정할 수 있습니다.</li>
                            <li><strong>폰트 크기:</strong> 메시지의 폰트 크기를 조절할 수 있습니다.</li>
                        </ul>
                    </div>
                </section>

                <!-- 데이터 백업 및 복원 -->
                <section id="section-backup" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
                    <h3 class="text-xl font-bold text-indigo-600 dark:text-indigo-400">9. 데이터 백업 및 복원</h3>
                    <div class="text-gray-700 dark:text-gray-300 space-y-2">
                        <p>
                            <strong>설정 탭 > 시스템</strong>에서 데이터를 백업하거나 복원할 수 있습니다. 클라우드 동기화가 켜져 있고 로그인한 경우 클라우드에 저장하며, 그 외에는 JSON 파일을 사용합니다.
                        </p>
                        <ul class="list-disc list-inside text-sm ml-2 space-y-1">
                            <li><strong>데이터 백업:</strong> 현재 기기의 설정, 스케줄, 차계부 데이터를 클라우드 또는 JSON 파일로 저장합니다.</li>
                            <li><strong>자동 백업:</strong> 시스템 탭에서 사용 여부와 시점(매일 앱을 열 때, 스케줄 완료 시, 스케줄 저장 후)을 설정합니다. 백업은 JSON 파일 다운로드이며, 브라우저가 자동 다운로드를 제한할 수 있습니다.</li>
                            <li><strong>데이터 복원:</strong> 백업된 JSON 파일을 선택하여 데이터를 복원할 수 있습니다.</li>
                        </ul>
                    </div>
                </section>

                <!-- 클라우드 동기화 -->
                <section id="section-cloud" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow space-y-3">
                    <h3 class="text-xl font-bold text-indigo-600 dark:text-indigo-400">10. 클라우드 동기화</h3>
                    <div class="text-gray-700 dark:text-gray-300 space-y-2">
                        <p>
                            <strong>설정 탭 > 시스템</strong>에서 Supabase 클라우드 동기화를 활성화하여 여러 기기 간에 데이터를 동기화할 수 있습니다.
                        </p>
                        <ul class="list-disc list-inside text-sm ml-2 space-y-1">
                            <li><strong>로그인:</strong> 앱을 처음 실행하면 로그인·회원가입 창이 한 번 표시됩니다. 로그인하면 클라우드 동기화가 활성화되며, 건너뛴 경우 설정 탭 > 시스템에서 클라우드 동기화를 켜고 로그인할 수 있습니다.</li>
                            <li><strong>동기화:</strong> 스케줄과 차계부는 실시간 구독으로 반영됩니다. 대리점·코스 등 기본 데이터는 앱 실행 및 약 5분 간격으로 동기화됩니다.</li>
                            <li><strong>공용 대리점·코스:</strong> 로그인한 사용자는 공용 카탈로그의 대리점과 코스를 사용할 수 있습니다. 새 항목은 공용으로 배포되지만, 수정 및 삭제(숨김)는 사용자별로 관리됩니다. 자세한 내용은 '대리점 및 코스 관리'를 참고하세요.</li>
                            <li><strong>개인 데이터:</strong> 스케줄과 사용자별 변경 사항은 공용 카탈로그와 별도로 관리됩니다. 공용 항목을 수정하거나 숨긴 내용은 다른 사용자에게 영향을 주지 않습니다.</li>
                            <li><strong>로그아웃:</strong> 로그아웃하면 로컬 데이터만 사용하게 됩니다.</li>
                        </ul>
                    </div>
                </section>

                <div class="text-center text-sm text-gray-500 mt-8">
                    <p>배송 스케줄러 v${g.state.appVersion}</p>
                </div>
            </div>
        `}}class pa{static calculateMaintenanceAlerts(){return _.calculateMaintenanceAlerts(g.state.vehicleLog,g.state.maintenanceCategories)}static render(){const e=g.state.selectedVehicleLogMonth;let t=[];if(e==="all")t=[...g.state.vehicleLog.mileage];else if(e&&e.startsWith("year-")){const u=parseInt(e.split("-")[1]);t=g.state.vehicleLog.mileage.filter(p=>new Date(p.date).getFullYear()===u)}else{const[u,p]=e.split("-");t=g.state.vehicleLog.mileage.filter(v=>{const k=new Date(v.date);return k.getFullYear()===parseInt(u)&&k.getMonth()+1===parseInt(p)})}const a=[...g.state.vehicleLog.mileage].sort((u,p)=>new Date(u.date)-new Date(p.date));let s=0,r=0,i=0;const n=new Set(t.map(u=>u.id));for(let u=0;u<a.length;u++){const p=a[u];if(n.has(p.id)&&u>0){const v=a[u-1];s+=p.value-v.value}}t.forEach(u=>{u.fuelAmount&&(r+=u.fuelAmount),u.fuelCost&&(i+=u.fuelCost)});let l=0,d=0,m=null;for(const u of a)if(u.fuelAmount&&u.fuelAmount>0){if(m){const p=u.value-m.value;l+=p,d+=u.fuelAmount}m=u}const y=d>0&&l>0?(l/d).toFixed(2):"N/A",h=this.calculateMaintenanceAlerts();let w="전체",x="전체";return e==="all"?(w="전체",x="전체"):e&&e.startsWith("year-")?(w=e.split("-")[1]+"년",x=e.split("-")[1]+"년"):e&&(w=e,x=e),`
            <div class="p-3 sm:p-4 md:p-6 bg-white dark:bg-gray-900 min-h-screen">
                <h2 class="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4 sm:mb-6">차계부</h2>

                <!-- 정비 알림 섹션 -->
                ${h.length>0?`
                    <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
                        <div class="flex justify-between items-center mb-3">
                            <h3 class="text-lg font-semibold text-yellow-800 dark:text-yellow-200">⚠️ 정비 알림</h3>
                            <span class="text-sm text-yellow-600 dark:text-yellow-400">${h.length}개 항목 확인 필요</span>
                        </div>
                        <div class="space-y-3">
                            ${h.map(u=>{const p={urgent:"bg-red-500",warning:"bg-yellow-500"},v={urgent:"긴급",warning:"주의"},k=p[u.overallStatus];return`
                                    <div class="bg-white dark:bg-gray-800 rounded-lg p-3 shadow-sm">
                                        <div class="flex justify-between items-center mb-2">
                                            <span class="font-medium text-gray-800 dark:text-gray-200">${u.category}</span>
                                            <span class="text-xs px-2 py-1 rounded-full text-white ${k}">${v[u.overallStatus]}</span>
                                        </div>
                                        ${u.kmStatus!=="none"?`
                                            <div class="mb-2">
                                                <div class="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                                                    <span>주행거리</span>
                                                    <span>${u.kmRemaining.toLocaleString()}km 남음</span>
                                                </div>
                                                <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                    <div class="${k} h-2 rounded-full transition-all duration-300" style="width: ${u.kmProgress}%"></div>
                                                </div>
                                            </div>
                                        `:""}
                                        ${u.monthStatus!=="none"?`
                                            <div>
                                                <div class="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                                                    <span>기간</span>
                                                    <span>${u.monthRemaining}개월 남음</span>
                                                </div>
                                                <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                    <div class="${k} h-2 rounded-full transition-all duration-300" style="width: ${u.monthProgress}%"></div>
                                                </div>
                                            </div>
                                        `:""}
                                    </div>
                                `}).join("")}
                        </div>
                    </div>
                `:""}

                <!-- 월 선택 필터 -->
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4 mb-4 sm:mb-6">
                    <h3 class="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200">주행 및 주유 기록 (${w})</h3>
                    <div class="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                        <button id="vehicle-log-month-filter" data-action="toggle-vehicle-log-month-filter"
                                class="px-3 sm:px-4 py-2 sm:py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-xs sm:text-sm font-medium min-h-[44px] w-full sm:w-auto flex items-center justify-center gap-2">
                            <span>📅</span>
                            <span>${x}</span>
                        </button>
                    </div>
                </div>

                <!-- 월 필터 모달 -->
                ${g.state.showVehicleLogMonthFilterModal?`
                    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center" data-action="close-vehicle-log-month-filter-modal">
                        <div class="bg-white dark:bg-gray-800 w-full sm:w-auto sm:rounded-lg rounded-t-lg p-4 sm:p-6 space-y-3 sm:space-y-4 shadow-lg">
                            <h4 class="text-lg font-semibold text-gray-800 dark:text-gray-100">기간 선택</h4>
                            <div class="space-y-2">
                                <button data-action="select-vehicle-log-current-month" 
                                        class="w-full p-3 text-left bg-gray-100 dark:bg-gray-700 hover:bg-indigo-100 dark:hover:bg-indigo-900 rounded-md text-gray-800 dark:text-gray-200 font-medium transition-colors min-h-[44px]">
                                    이번 달
                                </button>
                                <button data-action="select-vehicle-log-year-picker" 
                                        class="w-full p-3 text-left bg-gray-100 dark:bg-gray-700 hover:bg-indigo-100 dark:hover:bg-indigo-900 rounded-md text-gray-800 dark:text-gray-200 font-medium transition-colors min-h-[44px]">
                                    년
                                </button>
                                <button data-action="select-vehicle-log-month-picker" 
                                        class="w-full p-3 text-left bg-gray-100 dark:bg-gray-700 hover:bg-indigo-100 dark:hover:bg-indigo-900 rounded-md text-gray-800 dark:text-gray-200 font-medium transition-colors min-h-[44px]">
                                    월
                                </button>
                                <button data-action="select-vehicle-log-all" 
                                        class="w-full p-3 text-left bg-gray-100 dark:bg-gray-700 hover:bg-indigo-100 dark:hover:bg-indigo-900 rounded-md text-gray-800 dark:text-gray-200 font-medium transition-colors min-h-[44px]">
                                    전체
                                </button>
                            </div>
                            <button class="w-full p-3 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 rounded-md text-gray-800 dark:text-gray-200 font-medium transition-colors min-h-[44px]"
                                    data-action="close-vehicle-log-month-filter-modal">
                                닫기
                            </button>
                        </div>
                    </div>
                `:""}

                <!-- 월 선택기 모달 -->
                ${g.state.showVehicleLogMonthPickerModal?`
                    ${(()=>{const u=new Date,p=new Map,v=(S,I)=>{const U=`${S}-${String(I).padStart(2,"0")}`;p.set(U,{key:U,label:`${S}년 ${I}월`})};return v(u.getFullYear(),u.getMonth()+1),g.state.vehicleLog.mileage.forEach(S=>{const I=new Date(S.date);Number.isNaN(I.getTime())||v(I.getFullYear(),I.getMonth()+1)}),`
                            <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center" data-action="close-vehicle-log-month-picker-modal">
                                <div class="bg-white dark:bg-gray-800 w-full sm:w-96 sm:rounded-lg rounded-t-lg p-4 sm:p-6 shadow-lg">
                                    <h4 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">월 선택</h4>
                                    <div class="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                                        ${[...p.values()].sort((S,I)=>I.key.localeCompare(S.key)).map(S=>`
                                            <button data-action="select-vehicle-log-specific-month" data-year="${S.key.split("-")[0]}" data-month="${S.key.split("-")[1]}"
                                                    class="w-full p-3 text-center ${g.state.selectedVehicleLogMonth===S.key?"bg-indigo-600 text-white hover:bg-indigo-700":"bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-indigo-100 dark:hover:bg-indigo-900"} rounded-md font-medium transition-colors min-h-[44px]">
                                                ${S.label}
                                            </button>
                                        `).join("")}
                                    </div>
                                    <button class="w-full p-3 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 rounded-md text-gray-800 dark:text-gray-200 font-medium transition-colors min-h-[44px] mt-4"
                                            data-action="close-vehicle-log-month-picker-modal">
                                        닫기
                                    </button>
                                </div>
                            </div>
                        `})()}
                `:""}

                <!-- 년 선택기 모달 -->
                ${g.state.showVehicleLogYearPickerModal?`
                    ${(()=>{const u=new Date,p=new Set([u.getFullYear()]);return g.state.vehicleLog.mileage.forEach(k=>{const S=new Date(k.date);Number.isNaN(S.getTime())||p.add(S.getFullYear())}),`
                            <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center" data-action="close-vehicle-log-year-picker-modal">
                                <div class="bg-white dark:bg-gray-800 w-full sm:w-96 sm:rounded-lg rounded-t-lg p-4 sm:p-6 shadow-lg">
                                    <h4 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">년 선택</h4>
                                    <div class="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
                                        ${[...p].sort((k,S)=>S-k).map(k=>`
                                            <button data-action="select-vehicle-log-specific-year" data-year="${k}"
                                                    class="w-full p-3 text-center ${g.state.selectedVehicleLogMonth===`year-${k}`?"bg-indigo-600 text-white hover:bg-indigo-700":"bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-indigo-100 dark:hover:bg-indigo-900"} rounded-md font-medium transition-colors min-h-[44px]">
                                                ${k}년
                                            </button>
                                        `).join("")}
                                    </div>
                                    <button class="w-full p-3 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 rounded-md text-gray-800 dark:text-gray-200 font-medium transition-colors min-h-[44px] mt-4"
                                            data-action="close-vehicle-log-year-picker-modal">
                                        닫기
                                    </button>
                                </div>
                            </div>
                        `})()}
                `:""}

                <!-- 월별 요약 -->
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6 text-center">
                    <div class="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-sm">
                        <p class="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">총 주행거리</p>
                        <p class="text-base sm:text-lg font-bold text-indigo-600 dark:text-indigo-400">${s.toLocaleString()} km</p>
                    </div>
                    <div class="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-sm">
                        <p class="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">총 주유량</p>
                        <p class="text-base sm:text-lg font-bold text-indigo-600 dark:text-indigo-400">${r.toLocaleString()} L</p>
                    </div>
                    <div class="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-sm">
                        <p class="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">총 주유금액</p>
                        <p class="text-base sm:text-lg font-bold text-indigo-600 dark:text-indigo-400">${i.toLocaleString()} 원</p>
                    </div>
                    <div class="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-sm">
                        <p class="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">평균 연비</p>
                        <p class="text-base sm:text-lg font-bold text-indigo-600 dark:text-indigo-400">${y} km/L</p>
                    </div>
                </div>

                <!-- 주행 기록 추가 폼 -->
                <div class="bg-gray-100 dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-md mb-4 sm:mb-6">
                    <h4 class="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">주행 기록 추가</h4>
                    <form data-action="add-mileage-record" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-3 items-end">
                        <div class="sm:col-span-1">
                            <label for="mileage-date" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">날짜</label>
                            <input type="date" id="mileage-date" name="date" value="${F.formatDate(new Date)}" class="mt-1 block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                        </div>
                        <div class="sm:col-span-1">
                            <label for="mileage-value" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">주행거리 (km)</label>
                            <input type="number" id="mileage-value" name="value" placeholder="예: 123456" class="mt-1 block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                        </div>
                        <div class="sm:col-span-1">
                            <label for="mileage-fuel-amount" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">주유량 (L)</label>
                            <input type="number" step="0.1" id="mileage-fuel-amount" name="fuelAmount" placeholder="예: 50.5" class="mt-1 block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                        </div>
                        <div class="sm:col-span-1">
                            <label for="mileage-fuel-price-per-liter" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">리터당 금액 (원/L)</label>
                            <input type="number" min="0" step="1" id="mileage-fuel-price-per-liter" name="fuelPricePerLiter" placeholder="예: 1700" class="mt-1 block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                        </div>
                        <div class="sm:col-span-1">
                            <button type="submit" class="w-full bg-indigo-600 text-white p-2 sm:p-3 rounded-md hover:bg-indigo-700 text-sm sm:text-base min-h-[44px] font-medium">추가</button>
                        </div>
                    </form>
                </div>

                <!-- 주행 기록 목록 -->
                <div class="lg:hidden space-y-3 mb-6 sm:mb-8">
                    ${this.renderMileageCards(t)}
                </div>
                <div class="hidden lg:block overflow-x-auto mb-6 sm:mb-8 shadow-md rounded-lg">
                    <table class="min-w-full bg-white dark:bg-gray-800 overflow-hidden">
                        <thead>
                            <tr>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">날짜</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider whitespace-nowrap">누적거리</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider whitespace-nowrap">일주행</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider whitespace-nowrap">주유량</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider whitespace-nowrap">리터당 금액</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider whitespace-nowrap">주유 합계</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-center text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">관리</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.renderMileageRecords(t)}
                        </tbody>
                    </table>
                </div>

                <!-- 정비 기록 섹션 -->
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
                    <h3 class="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200">정비 기록</h3>
                    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full sm:w-auto">
                        <select id="maintenance-filter" data-action="change-maintenance-filter"
                                class="p-2 sm:p-3 w-full sm:w-auto border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                            <option value="">전체</option>
                            ${g.state.maintenanceCategories.map(u=>`
                                <option value="${u}" ${g.state.selectedMaintenanceFilter===u?"selected":""}>
                                    ${u}
                                </option>
                            `).join("")}
                        </select>
                        <button data-action="add-maintenance-category" class="bg-blue-500 text-white p-2 sm:p-3 rounded-md hover:bg-blue-600 text-xs sm:text-sm font-medium min-h-[44px] w-full sm:w-auto">항목 추가</button>
                    </div>
                </div>

                <!-- 정비 기록 추가 폼 -->
                <div class="bg-gray-100 dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-md mb-4 sm:mb-6">
                    <h4 class="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">정비 기록 추가</h4>
                    <form data-action="add-maintenance-record" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-3 items-end">
                        <div class="sm:col-span-1">
                            <label for="maint-date" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">날짜</label>
                            <input type="date" id="maint-date" name="date" value="${F.formatDate(new Date)}" class="mt-1 block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                        </div>
                        <div class="sm:col-span-1">
                            <label for="maint-item-select" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">항목</label>
                            <select id="maint-item-select" name="item" class="mt-1 block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base" onchange="if(this.value === '기타') document.getElementById('maint-item-other-container').classList.remove('hidden'); else document.getElementById('maint-item-other-container').classList.add('hidden');">
                                ${g.state.maintenanceCategories.map(u=>`<option value="${u}">${u}</option>`).join("")}
                            </select>
                            <div id="maint-item-other-container" class="mt-2 hidden">
                                <input type="text" id="maint-item-other" name="item-other" placeholder="직접 입력" class="block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                            </div>
                        </div>
                        <div class="sm:col-span-1">
                            <label for="maint-cost" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">비용 (원)</label>
                            <input type="number" id="maint-cost" name="cost" placeholder="예: 50000" class="mt-1 block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                        </div>
                        <div class="sm:col-span-1">
                            <label for="maint-mileage" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">주행거리 (km)</label>
                            <input type="number" id="maint-mileage" name="mileage" placeholder="예: 123456" class="mt-1 block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                        </div>
                        <div class="sm:col-span-1">
                            <button type="submit" class="w-full bg-indigo-600 text-white p-2 sm:p-3 rounded-md hover:bg-indigo-700 text-sm sm:text-base min-h-[44px] font-medium">추가</button>
                        </div>
                        <div class="sm:col-span-2 lg:col-span-5">
                            <label for="maint-notes" class="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">메모</label>
                            <textarea id="maint-notes" name="notes" rows="2" class="mt-1 block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base"></textarea>
                        </div>
                    </form>
                </div>

                <!-- 정비 기록 목록 -->
                <div class="lg:hidden space-y-3 mb-6 sm:mb-8">
                    ${this.renderMaintenanceCards()}
                </div>
                <div class="hidden lg:block overflow-x-auto mb-6 sm:mb-8 shadow-md rounded-lg">
                    <table class="min-w-full bg-white dark:bg-gray-800 overflow-hidden">
                        <thead>
                            <tr>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">날짜</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">항목</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider whitespace-nowrap">비용</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider whitespace-nowrap">주행거리</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">메모</th>
                                <th class="py-2 px-2 sm:px-4 bg-gray-100 dark:bg-gray-700 text-center text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">관리</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.renderMaintenanceRecords(t)}
                        </tbody>
                    </table>
                </div>

                <!-- 정비 주기 설정 -->
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200">정비 주기 설정</h3>
                    <button data-action="toggle-maintenance-intervals" 
                            class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-1 rounded transition-colors">
                        <span id="maintenance-intervals-toggle-icon">${g.state.isMaintenanceIntervalsCollapsed?"▼":"▲"}</span>
                    </button>
                </div>
                <div class="bg-gray-100 dark:bg-gray-800 p-3 sm:p-4 rounded-lg shadow-md ${g.state.isMaintenanceIntervalsCollapsed?"hidden":""}">
                    <form data-action="save-maintenance-intervals" class="space-y-3 sm:space-y-4">
                        ${g.state.maintenanceCategories.filter(u=>u!=="기타").map(u=>{const p=g.state.vehicleLog.settings.maintenanceIntervals[u]||{km:0,months:0},v=typeof p=="object"?p.km:p,k=typeof p=="object"?p.months:0;return`
                                <div class="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-4 items-center">
                                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">${u}</label>
                                    <div>
                                        <input type="number" name="interval-km-${u}" value="${v}" placeholder="주행거리 (km)"
                                               class="block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                                        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">km 주기</p>
                                    </div>
                                    <div>
                                        <input type="number" name="interval-months-${u}" value="${k}" placeholder="기간 (개월)"
                                               class="block w-full p-2 sm:p-3 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                                        <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">개월 주기</p>
                                    </div>
                                    <div class="flex justify-end">
                                        <button type="button" data-action="delete-maintenance-category" data-category="${u}"
                                                class="text-red-500 hover:text-red-700 text-sm font-medium p-2 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                            삭제
                                        </button>
                                    </div>
                                </div>
                            `}).join("")}
                        <button type="submit" class="w-full bg-indigo-600 text-white p-2 sm:p-3 rounded-md hover:bg-indigo-700 text-sm sm:text-base min-h-[44px] font-medium mt-4">정비 주기 저장</button>
                    </form>
                </div>
            </div>
        `}static renderMileageRecords(e){const t=[...g.state.vehicleLog.mileage].sort((s,r)=>new Date(s.date)-new Date(r.date)),a=new Map;for(let s=0;s<t.length;s++){const r=t[s];let i=0;if(s>0){const n=t[s-1];i=r.value-n.value}a.set(r.id,i)}return e.sort((s,r)=>new Date(r.date)-new Date(s.date)),e.length===0?'<tr><td colspan="7" class="text-center py-4 text-gray-500 dark:text-gray-400">주행 기록이 없습니다.</td></tr>':e.map(s=>{const r=g.state.editingMileageId===s.id,i=r?g.state.editingMileageData:s,n=a.get(s.id)||0,l=i.fuelPricePerLiter??(i.fuelAmount>0&&i.fuelCost!=null?Math.round(i.fuelCost/i.fuelAmount):null);return r?`
                    <tr class="border-b border-gray-200 dark:border-gray-700" data-editing-mileage-row="true">
                        <td class="py-2 px-2 sm:px-4">
                            <input type="date" name="date" value="${i.date}" class="w-full bg-transparent border-0 p-0 text-xs sm:text-sm">
                        </td>
                        <td class="py-2 px-2 sm:px-4 text-right">
                            <input type="number" name="value" value="${i.value}" class="w-full bg-transparent border-0 p-0 text-xs sm:text-sm text-right">
                        </td>
                        <td class="py-2 px-2 sm:px-4 text-right text-gray-500">-</td>
                        <td class="py-2 px-2 sm:px-4 text-right">
                            <input type="number" step="0.1" name="fuelAmount" value="${i.fuelAmount||""}" class="w-full bg-transparent border-0 p-0 text-xs sm:text-sm text-right">
                        </td>
                        <td class="py-2 px-2 sm:px-4 text-right">
                            <input type="number" min="0" step="1" name="fuelPricePerLiter" value="${l??""}" class="w-full bg-transparent border-0 p-0 text-xs sm:text-sm text-right">
                        </td>
                        <td class="py-2 px-2 sm:px-4 text-right text-xs sm:text-sm">
                            ${i.fuelCost?i.fuelCost.toLocaleString():"-"}
                        </td>
                        <td class="py-2 px-2 sm:px-4 text-center whitespace-nowrap">
                            <button data-action="save-mileage-record" data-id="${s.id}" class="text-green-500 hover:text-green-700 mr-1 sm:mr-2 text-xs sm:text-sm">저장</button>
                            <button data-action="cancel-edit-mileage-record" class="text-gray-500 hover:text-gray-700 text-xs sm:text-sm">취소</button>
                        </td>
                    </tr>
                `:`
                    <tr class="border-b border-gray-200 dark:border-gray-700">
                        <td class="py-2 px-2 sm:px-4 text-xs sm:text-sm">${F.formatDate(new Date(s.date),"MM-DD")}</td>
                        <td class="py-2 px-2 sm:px-4 text-right text-xs sm:text-sm">${s.value.toLocaleString()}</td>
                        <td class="py-2 px-2 sm:px-4 text-right text-gray-600 dark:text-gray-300 text-xs sm:text-sm">${n>0?"+"+n.toLocaleString():"-"}</td>
                        <td class="py-2 px-2 sm:px-4 text-right text-xs sm:text-sm">${s.fuelAmount?s.fuelAmount.toLocaleString():"-"}</td>
                        <td class="py-2 px-2 sm:px-4 text-right text-xs sm:text-sm">${l!=null?l.toLocaleString():"-"}</td>
                        <td class="py-2 px-2 sm:px-4 text-right text-xs sm:text-sm">${s.fuelCost?s.fuelCost.toLocaleString():"-"}</td>
                        <td class="py-2 px-2 sm:px-4 text-center whitespace-nowrap">
                            <button data-action="start-edit-mileage-record" data-id="${s.id}" class="text-blue-500 hover:text-blue-700 mr-1 sm:mr-2 text-xs sm:text-sm">수정</button>
                            <button data-action="delete-mileage" data-id="${s.id}" class="text-red-500 hover:text-red-700 text-xs sm:text-sm">삭제</button>
                        </td>
                    </tr>
                `}).join("")}static renderMileageCards(e){const t=[...g.state.vehicleLog.mileage].sort((r,i)=>new Date(r.date)-new Date(i.date)),a=new Map;for(let r=0;r<t.length;r++){const i=t[r],n=t[r-1];a.set(i.id,n?i.value-n.value:0)}const s=[...e].sort((r,i)=>new Date(i.date)-new Date(r.date));return s.length===0?'<p class="rounded-lg bg-white dark:bg-gray-800 p-4 text-center text-gray-500 dark:text-gray-400">주행 기록이 없습니다.</p>':s.map(r=>{const i=g.state.editingMileageId===r.id,n=i?g.state.editingMileageData:r,l=a.get(r.id)||0,d=n.fuelPricePerLiter??(n.fuelAmount>0&&n.fuelCost!=null?Math.round(n.fuelCost/n.fuelAmount):null);return i?`
                    <article class="rounded-lg border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-gray-800 p-3 shadow-sm space-y-3" data-editing-mileage-row="true">
                        <h4 class="font-semibold text-gray-800 dark:text-gray-100">주행 기록 수정</h4>
                        <label class="block text-sm text-gray-600 dark:text-gray-300">
                            날짜
                            <input type="date" name="date" value="${n.date}" class="mt-1 w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2">
                        </label>
                        <div class="grid grid-cols-2 gap-2">
                            <label class="block text-sm text-gray-600 dark:text-gray-300">
                                누적거리 (km)
                                <input type="number" name="value" value="${n.value}" class="mt-1 w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2">
                            </label>
                            <div class="text-sm text-gray-600 dark:text-gray-300">
                                일주행거리
                                <p class="mt-1 rounded bg-gray-100 dark:bg-gray-700 p-2 text-right">${l>0?"+"+l.toLocaleString():"-"} km</p>
                            </div>
                            <label class="block text-sm text-gray-600 dark:text-gray-300">
                                주유량 (L)
                                <input type="number" step="0.1" name="fuelAmount" value="${n.fuelAmount||""}" class="mt-1 w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2">
                            </label>
                            <label class="block text-sm text-gray-600 dark:text-gray-300">
                                리터당 금액 (원/L)
                                <input type="number" min="0" step="1" name="fuelPricePerLiter" value="${d??""}" class="mt-1 w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2">
                            </label>
                        </div>
                        <div class="text-sm text-gray-600 dark:text-gray-300">
                            주유 합계
                            <p class="mt-1 text-right font-semibold text-gray-900 dark:text-gray-100">${n.fuelCost?n.fuelCost.toLocaleString()+"원":"-"}</p>
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <button data-action="save-mileage-record" data-id="${r.id}" class="min-h-[44px] rounded bg-green-600 px-3 py-2 font-medium text-white hover:bg-green-700">저장</button>
                            <button data-action="cancel-edit-mileage-record" class="min-h-[44px] rounded bg-gray-200 px-3 py-2 font-medium text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-100 dark:hover:bg-gray-500">취소</button>
                        </div>
                    </article>
                `:`
                <article class="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 shadow-sm">
                    <div class="mb-3 flex items-center justify-between gap-2 border-b border-gray-200 dark:border-gray-700 pb-2">
                        <h4 class="font-semibold text-gray-900 dark:text-gray-100">${F.formatDate(new Date(r.date))}</h4>
                        <div class="flex shrink-0 gap-3">
                            <button data-action="start-edit-mileage-record" data-id="${r.id}" class="font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400">수정</button>
                            <button data-action="delete-mileage" data-id="${r.id}" class="font-medium text-red-600 hover:text-red-800 dark:text-red-400">삭제</button>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-x-3 gap-y-2">
                        <div>
                            <p class="text-xs text-gray-500 dark:text-gray-400">누적거리</p>
                            <p class="font-semibold text-gray-900 dark:text-gray-100">${r.value.toLocaleString()} km</p>
                        </div>
                        <div>
                            <p class="text-xs text-gray-500 dark:text-gray-400">일주행</p>
                            <p class="font-semibold text-gray-900 dark:text-gray-100">${l>0?"+"+l.toLocaleString():"-"} km</p>
                        </div>
                        <div>
                            <p class="text-xs text-gray-500 dark:text-gray-400">주유량</p>
                            <p class="font-semibold text-gray-900 dark:text-gray-100">${r.fuelAmount?r.fuelAmount.toLocaleString()+" L":"-"}</p>
                        </div>
                        <div>
                            <p class="text-xs text-gray-500 dark:text-gray-400">리터당 금액</p>
                            <p class="font-semibold text-gray-900 dark:text-gray-100">${d!=null?d.toLocaleString()+"원/L":"-"}</p>
                        </div>
                        <div class="col-span-2 border-t border-gray-100 dark:border-gray-700 pt-2">
                            <p class="text-xs text-gray-500 dark:text-gray-400">주유 합계</p>
                            <p class="font-semibold text-indigo-700 dark:text-indigo-300">${r.fuelCost?r.fuelCost.toLocaleString()+"원":"-"}</p>
                        </div>
                    </div>
                </article>
            `}).join("")}static renderMaintenanceRecords(e){let t=g.state.vehicleLog.maintenance||[];const a=g.state.selectedMaintenanceFilter;return a&&a!==""&&(t=t.filter(s=>s.item===a)),t.sort((s,r)=>new Date(r.date)-new Date(s.date)),t.length===0?'<tr><td colspan="6" class="text-center py-4 text-gray-500 dark:text-gray-400 text-xs sm:text-sm">정비 기록이 없습니다.</td></tr>':t.map(s=>{const r=g.state.editingMaintenanceId===s.id,i=r?g.state.editingMaintenanceData:s;return r?`
                    <tr class="border-b border-gray-200 dark:border-gray-700" data-editing-maintenance-row="true">
                        <td class="py-2 px-2 sm:px-4">
                            <input type="date" name="date" value="${i.date}" class="w-full bg-transparent border-0 p-0 text-xs sm:text-sm">
                        </td>
                        <td class="py-2 px-2 sm:px-4">
                            <select name="item-select" class="w-full bg-transparent border-0 p-0 text-xs sm:text-sm" onchange="if(this.value === '기타') this.nextElementSibling.classList.remove('hidden'); else this.nextElementSibling.classList.add('hidden');">
                                ${g.state.maintenanceCategories.map(n=>`
                                    <option value="${n}" ${i.item===n?"selected":""}>${n}</option>
                                `).join("")}
                                <option value="기타" ${g.state.maintenanceCategories.includes(i.item)?"":"selected"}>기타</option>
                            </select>
                            <div class="${g.state.maintenanceCategories.includes(i.item)?"hidden":""} mt-1">
                                <input type="text" name="item-other" value="${g.state.maintenanceCategories.includes(i.item)?"":i.item}" placeholder="직접 입력" class="w-full bg-transparent border-0 p-0 text-xs sm:text-sm">
                            </div>
                        </td>
                        <td class="py-2 px-2 sm:px-4 text-right">
                            <input type="number" name="cost" value="${i.cost||""}" class="w-full bg-transparent border-0 p-0 text-xs sm:text-sm text-right">
                        </td>
                        <td class="py-2 px-2 sm:px-4 text-right">
                            <input type="number" name="mileage" value="${i.mileage||""}" class="w-full bg-transparent border-0 p-0 text-xs sm:text-sm text-right">
                        </td>
                        <td class="py-2 px-2 sm:px-4">
                            <textarea name="notes" rows="3" class="w-full min-w-[160px] max-w-[320px] resize-y bg-transparent border-0 p-0 text-xs sm:text-sm">${i.notes||""}</textarea>
                        </td>
                        <td class="py-2 px-2 sm:px-4 text-center whitespace-nowrap">
                            <button data-action="save-maintenance-record" data-id="${s.id}" class="text-green-500 hover:text-green-700 mr-1 sm:mr-2 text-xs sm:text-sm">저장</button>
                            <button data-action="cancel-edit-maintenance-record" class="text-gray-500 hover:text-gray-700 text-xs sm:text-sm">취소</button>
                        </td>
                    </tr>
                `:`
                    <tr class="border-b border-gray-200 dark:border-gray-700">
                        <td class="py-2 px-2 sm:px-4 text-xs sm:text-sm">${F.formatDate(new Date(s.date),"MM-DD")}</td>
                        <td class="py-2 px-2 sm:px-4 text-xs sm:text-sm">${s.item}</td>
                        <td class="py-2 px-2 sm:px-4 text-right text-xs sm:text-sm">${s.cost?s.cost.toLocaleString():"-"}</td>
                        <td class="py-2 px-2 sm:px-4 text-right text-xs sm:text-sm">${s.mileage?s.mileage.toLocaleString():"-"}</td>
                        <td class="py-2 px-2 sm:px-4 align-top text-xs sm:text-sm">
                            <div class="min-w-[160px] max-w-[320px] whitespace-pre-wrap break-words">${s.notes||"-"}</div>
                        </td>
                        <td class="py-2 px-2 sm:px-4 text-center whitespace-nowrap">
                            <button data-action="start-edit-maintenance-record" data-id="${s.id}" class="text-blue-500 hover:text-blue-700 mr-1 sm:mr-2 text-xs sm:text-sm">수정</button>
                            <button data-action="delete-maintenance" data-id="${s.id}" class="text-red-500 hover:text-red-700 text-xs sm:text-sm">삭제</button>
                        </td>
                    </tr>
                `}).join("")}static renderMaintenanceCards(){let e=[...g.state.vehicleLog.maintenance||[]];const t=g.state.selectedMaintenanceFilter;return t&&(e=e.filter(a=>a.item===t)),e.sort((a,s)=>new Date(s.date)-new Date(a.date)),e.length===0?'<p class="rounded-lg bg-white dark:bg-gray-800 p-4 text-center text-gray-500 dark:text-gray-400">정비 기록이 없습니다.</p>':e.map(a=>{const s=g.state.editingMaintenanceId===a.id,r=s?g.state.editingMaintenanceData:a,i=!g.state.maintenanceCategories.includes(r.item);return s?`
                    <article class="rounded-lg border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-gray-800 p-3 shadow-sm space-y-3" data-editing-maintenance-row="true">
                        <h4 class="font-semibold text-gray-800 dark:text-gray-100">정비 기록 수정</h4>
                        <label class="block text-sm text-gray-600 dark:text-gray-300">
                            날짜
                            <input type="date" name="date" value="${r.date}" class="mt-1 w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2">
                        </label>
                        <label class="block text-sm text-gray-600 dark:text-gray-300">
                            항목
                            <select name="item-select" class="mt-1 w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2" onchange="if(this.value === '기타') this.nextElementSibling.classList.remove('hidden'); else this.nextElementSibling.classList.add('hidden');">
                                ${g.state.maintenanceCategories.map(n=>`
                                    <option value="${n}" ${r.item===n?"selected":""}>${n}</option>
                                `).join("")}
                                <option value="기타" ${i?"selected":""}>기타</option>
                            </select>
                            <span class="${i?"":"hidden"} mt-2 block">
                                <input type="text" name="item-other" value="${i?r.item:""}" placeholder="정비 항목 입력" class="w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2">
                            </span>
                        </label>
                        <div class="grid grid-cols-2 gap-2">
                            <label class="block text-sm text-gray-600 dark:text-gray-300">
                                비용 (원)
                                <input type="number" name="cost" value="${r.cost||""}" class="mt-1 w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2">
                            </label>
                            <label class="block text-sm text-gray-600 dark:text-gray-300">
                                주행거리 (km)
                                <input type="number" name="mileage" value="${r.mileage||""}" class="mt-1 w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2">
                            </label>
                        </div>
                        <label class="block text-sm text-gray-600 dark:text-gray-300">
                            메모
                            <textarea name="notes" rows="3" class="mt-1 w-full resize-y rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 p-2">${r.notes||""}</textarea>
                        </label>
                        <div class="grid grid-cols-2 gap-2">
                            <button data-action="save-maintenance-record" data-id="${a.id}" class="min-h-[44px] rounded bg-green-600 px-3 py-2 font-medium text-white hover:bg-green-700">저장</button>
                            <button data-action="cancel-edit-maintenance-record" class="min-h-[44px] rounded bg-gray-200 px-3 py-2 font-medium text-gray-800 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-100 dark:hover:bg-gray-500">취소</button>
                        </div>
                    </article>
                `:`
                <article class="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 shadow-sm">
                    <div class="mb-3 flex items-start justify-between gap-2 border-b border-gray-200 dark:border-gray-700 pb-2">
                        <div class="min-w-0">
                            <p class="text-xs text-gray-500 dark:text-gray-400">${F.formatDate(new Date(a.date))}</p>
                            <h4 class="break-words font-semibold text-gray-900 dark:text-gray-100">${a.item}</h4>
                        </div>
                        <div class="flex shrink-0 gap-3">
                            <button data-action="start-edit-maintenance-record" data-id="${a.id}" class="font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400">수정</button>
                            <button data-action="delete-maintenance" data-id="${a.id}" class="font-medium text-red-600 hover:text-red-800 dark:text-red-400">삭제</button>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-x-3 gap-y-2">
                        <div>
                            <p class="text-xs text-gray-500 dark:text-gray-400">비용</p>
                            <p class="font-semibold text-gray-900 dark:text-gray-100">${a.cost?a.cost.toLocaleString()+"원":"-"}</p>
                        </div>
                        <div>
                            <p class="text-xs text-gray-500 dark:text-gray-400">주행거리</p>
                            <p class="font-semibold text-gray-900 dark:text-gray-100">${a.mileage?a.mileage.toLocaleString()+" km":"-"}</p>
                        </div>
                        <div class="col-span-2 border-t border-gray-100 dark:border-gray-700 pt-2">
                            <p class="text-xs text-gray-500 dark:text-gray-400">메모</p>
                            <p class="whitespace-pre-wrap break-words text-gray-800 dark:text-gray-200">${a.notes||"-"}</p>
                        </div>
                    </div>
                </article>
            `}).join("")}}var b,D,Dt,It,Tt,_t,Ae,Ce,Et,Lt,Rt,Nt,Ot,Bt,Pt,Ft,jt,Ut,zt,Ht,Gt,Vt,Wt,qt,Jt,Kt,Yt;class Ne{static render(){return`
            ${c(this,b,Dt).call(this)}
            ${c(this,b,_t).call(this)}
            ${c(this,b,Tt).call(this)}
            ${c(this,b,Et).call(this)}
            ${c(this,b,Lt).call(this)}
            ${c(this,b,Rt).call(this)}
            ${c(this,b,Ot).call(this)}
            ${c(this,b,Bt).call(this)}
            ${c(this,b,jt).call(this)}
            ${c(this,b,Ut).call(this)}
            ${c(this,b,Ht).call(this)}
            ${c(this,b,zt).call(this)}
            ${c(this,b,Vt).call(this)}
            ${c(this,b,Wt).call(this)}
            ${c(this,b,qt).call(this)}
            ${c(this,b,Nt).call(this)}
            ${c(this,b,Pt).call(this)}
            ${c(this,b,Ft).call(this)}
            ${c(this,b,Gt).call(this)}
            ${c(this,b,Jt).call(this)}
            ${c(this,b,Kt).call(this)}
            ${c(this,b,Yt).call(this)}
            ${c(this,b,It).call(this)}
        `}static updateAgencyEditCourses(){const e=document.getElementById("edit-agency-courses");e&&(e.innerHTML=c(this,b,Ae).call(this))}static update(){const e=document.getElementById("modals-container");e&&(e.innerHTML=this.render())}}b=new WeakSet,D=function(e){if(!e.show)return"";const t=`grid gap-2 w-full ${e.buttons.length>2?"grid-cols-2":""}`;return`
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay">
                <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-xl w-full max-w-sm max-h-[90vh] overflow-y-auto ${e.textAlign||"text-center"}" onclick="if (!event.target.closest('[data-action]')) { event.stopPropagation(); }">
                    <h3 class="text-lg font-bold mb-4">${e.title}</h3>
                    <div class="text-gray-600 dark:text-gray-300 mb-6">${e.body}</div>
                    <div class="${t}">
                        ${e.buttons.map(a=>`
                            <button data-action="${a.action}" class="${a.class}">
                                ${a.text}
                            </button>
                        `).join("")}
                    </div>
                </div>
            </div>
        `},Dt=function(){return c(this,b,D).call(this,{show:App.state.showConfirmationModal,title:"주의",body:App.state.isCompleted?"<p>완료된 스케줄을 다시 수정하면 완료 상태와 코스별 완료 표시가 해제됩니다. 계속하시겠습니까?</p>":"<p>읽기 전용 상태를 해제하면 스케줄이 변경될 수 있으며, 자동 저장 기능이 활성화됩니다. 계속하시겠습니까?</p>",buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"close-all-modals"},{class:"bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600",text:"확인",action:"confirm-unlock-editing"}]})},It=function(){return c(this,b,D).call(this,{show:App.state.showAuthModal,title:"로그인 또는 회원가입",textAlign:"text-left",body:`
                <p class="mb-4">계정으로 로그인하거나 새로 가입해 여러 기기에서 데이터를 동기화할 수 있습니다. 로그인 없이 계속 사용할 수 있으며, 나중에 설정에서 클라우드 동기화를 켜고 로그인할 수도 있습니다.</p>
                <div class="space-y-3">
                    <div>
                        <label for="auth-prompt-email" class="block text-sm font-medium text-gray-700 dark:text-gray-300">이메일</label>
                        <input type="email" id="auth-prompt-email" autocomplete="email" placeholder="user@example.com"
                               class="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md p-2 text-sm">
                    </div>
                    <div>
                        <label for="auth-prompt-password" class="block text-sm font-medium text-gray-700 dark:text-gray-300">비밀번호</label>
                        <input type="password" id="auth-prompt-password" autocomplete="current-password" placeholder="비밀번호"
                               class="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md p-2 text-sm">
                    </div>
                </div>
            `,buttons:[{class:"bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700",text:"로그인",action:"supabase-sign-in"},{class:"bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700",text:"회원가입",action:"supabase-sign-up"},{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500 col-span-2",text:"로그인 없이 계속",action:"dismiss-auth-prompt"}]})},Tt=function(){var e;return c(this,b,D).call(this,{show:App.state.showDeleteAgencyModal,title:"대리점 삭제",body:`<p>'${(e=App.state.agencyToDelete)==null?void 0:e.name}' 대리점을 삭제하시겠습니까? 이 대리점은 스케줄에서도 제거됩니다.</p>`,buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-delete-agency"},{class:"bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600",text:"삭제",action:"confirm-delete-agency"}]})},_t=function(){if(!App.state.showAgencyEditModal||!App.state.agencyToEdit)return"";const e=App.state.agencyToEdit,t=e.palletMethod??(e.unloadingMethod==="지게차"?"forklift":"manual"),a=e.unloadingDoor??(e.doorLocation==="옆문"?"side":"rear"),s=`
            <form data-action="save-agency-changes" class="space-y-4 text-left">
                <input type="hidden" id="edit-agency-id" value="${e.id}">
                <div>
                    <label for="edit-agency-name" class="block text-sm font-medium text-gray-700 dark:text-gray-300">대리점명</label>
                    <input type="text" id="edit-agency-name" name="name" value="${e.name||""}" class="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                </div>
                <div>
                    <label for="edit-agency-address" class="block text-sm font-medium text-gray-700 dark:text-gray-300">주소</label>
                    <div class="flex gap-1 mt-1">
                        <input type="text" id="edit-agency-address" name="address" value="${e.address||""}" class="flex-grow px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                        <button type="button" data-action="find-coordinates-for-modal" class="bg-blue-500 text-white px-3 py-2 rounded-md text-xs hover:bg-blue-600 whitespace-nowrap flex-shrink-0">좌표찾기</button>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label for="edit-agency-latitude" class="block text-sm font-medium text-gray-700 dark:text-gray-300">위도</label>
                        <input type="number" step="any" id="edit-agency-latitude" name="latitude" value="${e.latitude||""}" class="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="예: 36.7834">
                    </div>
                    <div>
                        <label for="edit-agency-longitude" class="block text-sm font-medium text-gray-700 dark:text-gray-300">경도</label>
                        <input type="number" step="any" id="edit-agency-longitude" name="longitude" value="${e.longitude||""}" class="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="예: 127.0000">
                    </div>
                </div>
                <div>
                    <label for="edit-agency-geofence-radius" class="block text-sm font-medium text-gray-700 dark:text-gray-300">지오펜스 반경 (m)</label>
                    <input type="number" id="edit-agency-geofence-radius" name="geofenceRadius" value="${e.geofenceRadius||20}" min="10" step="10" class="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                    <div class="flex gap-1 mt-1">
                        <button type="button" onclick="const input = document.getElementById('edit-agency-geofence-radius'); input.value=20; input.dispatchEvent(new Event('input', { bubbles: true }));" class="flex-1 px-2 py-1 text-xs bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 rounded text-gray-800 dark:text-gray-200">일반(20)</button>
                        <button type="button" onclick="const input = document.getElementById('edit-agency-geofence-radius'); input.value=150; input.dispatchEvent(new Event('input', { bubbles: true }));" class="flex-1 px-2 py-1 text-xs bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 rounded text-gray-800 dark:text-gray-200">대형(150)</button>
                        <button type="button" onclick="const input = document.getElementById('edit-agency-geofence-radius'); input.value=300; input.dispatchEvent(new Event('input', { bubbles: true }));" class="flex-1 px-2 py-1 text-xs bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 rounded text-gray-800 dark:text-gray-200">물류(300)</button>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">GPS 자동 기록 시 도착/출발을 인식하는 반경입니다.</p>
                </div>
                <div>
                    <label for="edit-agency-phone" class="block text-sm font-medium text-gray-700 dark:text-gray-300">전화번호</label>
                    <input type="tel" id="edit-agency-phone" name="phone" value="${e.phone||""}" class="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                </div>
                <div>
                    <label for="edit-agency-pallet-method" class="block text-sm font-medium text-gray-700 dark:text-gray-300">파레트 하차방법</label>
                    <select id="edit-agency-pallet-method" name="palletMethod" class="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                        <option value="manual" ${t==="manual"?"selected":""}>수작업</option>
                        <option value="forklift" ${t==="forklift"?"selected":""}>지게차</option>
                    </select>
                </div>
                <div>
                    <label for="edit-agency-door-location" class="block text-sm font-medium text-gray-700 dark:text-gray-300">하차시 문위치</label>
                    <select id="edit-agency-door-location" name="unloadingDoor" class="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                        <option value="rear" ${a==="rear"?"selected":""}>뒷문</option>
                        <option value="side" ${a==="side"?"selected":""}>옆문</option>
                    </select>
                </div>
                <label class="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <input type="checkbox" name="palletSlipIssued" ${e.palletSlipIssued===!0||e.palletSlipIssued==="true"||e.palletSlipIssued==="on"?"checked":""} class="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500">
                    파레트 이동전표 발행
                </label>
                <div>
                    <label for="edit-agency-unavailable-times" class="block text-sm font-medium text-gray-700 dark:text-gray-300">납품 불가시간</label>
                    <input type="text" id="edit-agency-unavailable-times" name="unavailableTimes" value="${e.unavailableTimes||""}" placeholder="예: 12:00-13:00, 15:00-16:00" class="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">코스</label>
                    <input type="text" id="edit-agency-course-search" placeholder="코스 검색 (초성 가능)..." 
                           value="${App.state.agencyEditModalSearchQuery||""}"
                           class="mb-2 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                    <div id="edit-agency-courses" class="mt-1 rounded-md border border-gray-300 dark:border-gray-600 p-2 space-y-3 bg-white dark:bg-gray-700">
                        ${c(this,b,Ae).call(this)}
                    </div>
                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-2">각 코스별로 대리점의 우선순위를 입력하세요. (작은 숫자가 먼저 방문)</p>
                </div>
            </form>
        `;return c(this,b,D).call(this,{show:!0,title:"대리점 정보 수정",textAlign:"text-left",body:s,buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"close-agency-edit-modal"},{class:"bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600",text:"저장",action:"save-agency-changes"}]})},Ae=function(){const e=App.state.agencyToEdit;if(!e)return"";const t=new Set((e.courseIds||[]).map(Number)),a=App.state.courses.filter(r=>t.has(Number(r.id))).sort((r,i)=>r.name.localeCompare(i.name,"ko-KR")),s=App.state.courses.filter(r=>!t.has(Number(r.id))&&App.utils.matchText(r.name,App.state.agencyEditModalSearchQuery)).sort((r,i)=>r.name.localeCompare(i.name,"ko-KR"));return`
            <div>
                <p class="mb-2 text-xs font-semibold text-gray-600 dark:text-gray-300">
                    현재 소속 코스 (${a.length})
                </p>
                <div id="edit-agency-selected-courses" class="space-y-2">
                    ${a.length?a.map(r=>c(this,b,Ce).call(this,r,!0)).join(""):'<p class="text-xs text-gray-500">소속된 코스가 없습니다.</p>'}
                </div>
            </div>
            <div class="border-t border-gray-200 dark:border-gray-600 pt-2">
                <p class="mb-2 text-xs font-semibold text-gray-600 dark:text-gray-300">전체 코스</p>
                <div id="edit-agency-course-options" class="max-h-48 overflow-y-auto space-y-2">
                    ${s.length?s.map(r=>c(this,b,Ce).call(this,r,!1)).join(""):`<p class="text-xs text-gray-500">${App.state.courses.length?"검색 결과 없음":"등록된 코스 없음"}</p>`}
                </div>
            </div>
        `},Ce=function(e,t){const a=App.state.agencyToEdit,s=a!=null&&a.coursePriorities?a.coursePriorities[e.id]:"";return`
            <div class="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-gray-800 rounded">
                <input type="checkbox" name="courseIds" value="${e.id}" 
                       ${t?"checked":""}
                       class="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-500">
                <span class="text-sm flex-1">${e.name}</span>
                <input type="number" 
                       name="coursePriority-${e.id}"
                       placeholder="우선순위"
                       value="${s||""}"
                       ${t?"":"disabled"}
                       class="w-16 px-2 py-1 text-xs border border-gray-300 dark:border-gray-500 rounded bg-white dark:bg-gray-700 dark:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed">
            </div>
        `},Et=function(){var e;return c(this,b,D).call(this,{show:App.state.showDeleteCourseModal,title:"코스 삭제",body:`<p>'${(e=App.state.courseToDelete)==null?void 0:e.name}' 코스를 삭제하시겠습니까? 이 코스에 속한 대리점은 '코스 미지정'으로 변경됩니다.</p>`,buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-delete-course"},{class:"bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600",text:"삭제",action:"confirm-delete-course"}]})},Lt=function(){var e;return c(this,b,D).call(this,{show:App.state.showDeleteDriverModal,title:"배송기사 삭제",body:`<p>'${(e=App.state.driverToDelete)==null?void 0:e.name}' 기사를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.</p>`,buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-delete-driver"},{class:"bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600",text:"삭제",action:"confirm-delete-driver"}]})},Rt=function(){return c(this,b,D).call(this,{show:App.state.showLoadScheduleModal,title:"스케줄 불러오기",body:`<p>현재 날짜 스케줄이 '<strong>${App.state.dateToLoad}</strong>' 스케줄으로 덮어쓰기됩니다. 계속하시겠습니까?</p>`,buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-load-schedule"},{class:"bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600",text:"확인",action:"confirm-load-schedule"}]})},Nt=function(){if(!App.state.showReleaseNotesModal)return"";const e=`
            <div class="max-h-96 overflow-y-auto text-left space-y-4 pr-2">
                ${(App.state.releaseNotes&&Array.isArray(App.state.releaseNotes)?App.state.releaseNotes:[]).map(t=>`
                    <div class="border-b border-gray-200 dark:border-gray-700 pb-3 last:border-0">
                        <div class="flex justify-between items-center mb-1">
                            <h4 class="font-bold text-lg text-indigo-600 dark:text-indigo-400">${t.version}</h4>
                            <span class="text-xs text-gray-500 dark:text-gray-400">${t.date}</span>
                        </div>
                        <ul class="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1">
                            ${(t.changes||[]).map(a=>`<li>${a}</li>`).join("")}
                        </ul>
                    </div>
                `).join("")}
            </div>
        `;return c(this,b,D).call(this,{show:!0,title:"릴리즈 노트",body:e,buttons:[{class:"bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 w-full",text:"닫기",action:"close-release-notes-modal"}]})},Ot=function(){return c(this,b,D).call(this,{show:App.state.showDeleteHistoryModal,title:"스케줄 기록 삭제",body:`<p>'${App.state.historyDateToDelete}' 스케줄 기록을 삭제하시겠습니까?<br>이 작업은 되돌릴 수 없습니다.</p>`,buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-delete-history"},{class:"bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600",text:"삭제",action:"confirm-delete-history"}]})},Bt=function(){return c(this,b,D).call(this,{show:App.state.showRestoreModal,title:"데이터 복원",body:"<p>파일을 복원하면 현재 모든 데이터가 삭제되고 백업 데이터로 대체됩니다. 계속하시겠습니까?</p>",buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-restore"},{class:"bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600",text:"복원",action:"confirm-restore"}]})},Pt=function(){if(!App.state.showMemoModal||!App.state.memoModalData)return"";const{isEditing:e,editedMemoText:t,memo:a,editedPhotos:s,photos:r}=App.state.memoModalData,i=e?s:r,n=e?[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-edit-memo"},{class:"bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600",text:"저장",action:"save-memo"}]:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"닫기",action:"close-memo-modal"},{class:"bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600",text:"수정",action:"start-edit-memo"}];let l="";return e?l+=`
                <textarea data-action="update-edited-memo" class="w-full h-32 p-2 border rounded bg-white dark:bg-gray-700 text-sm text-gray-800 dark:text-gray-200 focus:ring-indigo-500 focus:border-indigo-500 mb-4" placeholder="메모 내용 입력...">${t||""}</textarea>
                <div class="mb-4">
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">사진 첨부</label>
                    <input type="file" accept="image/*" id="memo-photo-input" class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 dark:file:bg-gray-700 dark:file:text-gray-300">
                </div>
            `:l+=`
                <div class="max-h-40 overflow-y-auto bg-gray-100 dark:bg-gray-700 p-3 rounded mb-4">
                    <p class="whitespace-pre-wrap text-gray-800 dark:text-gray-200">${a||'<span class="text-gray-400">메모 없음</span>'}</p>
                </div>
            `,i&&i.length>0?l+=`
                <div class="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                    ${i.map(d=>`
                        <div class="relative group">
                            <img src="${d.data}" data-action="open-image-viewer" alt="메모 사진" class="w-full h-24 object-cover rounded border border-gray-200 dark:border-gray-600 cursor-pointer hover:opacity-80 transition-opacity">
                            ${e?`
                                <button type="button" data-action="remove-memo-photo" data-photo-id="${d.id}" class="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 shadow hover:bg-red-600 opacity-90">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                                    </svg>
                                </button>
                            `:""}
                        </div>
                    `).join("")}
                </div>
            `:e||(l+='<p class="text-xs text-gray-500 dark:text-gray-400">첨부된 사진 없음</p>'),c(this,b,D).call(this,{show:!0,title:`${App.state.memoModalData.agencyName||"대리점"} 메모`,textAlign:"text-left",body:l,buttons:n})},Ft=function(){return!App.state.showImageViewerModal||!App.state.imageViewerSrc?"":`
            <div class="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-90 modal-overlay" onclick="App.actions.closeImageViewer()">
                <div class="relative max-w-full max-h-full p-4 flex flex-col items-center">
                    <button class="absolute top-4 right-4 text-white text-4xl font-bold focus:outline-none z-50 drop-shadow-md" onclick="App.actions.closeImageViewer()">&times;</button>
                    <img src="${App.state.imageViewerSrc}" class="max-w-full max-h-[90vh] object-contain rounded shadow-lg" alt="확대 이미지" onclick="event.stopPropagation()">
                </div>
            </div>
        `},jt=function(){var e,t,a,s;return!App.state.showCorrectionModal||!App.state.correctionData?"":c(this,b,D).call(this,{show:!0,title:"이동 시간 보정",body:`
                <p class="mb-2"><strong>경로:</strong> ${(e=App.state.correctionData)==null?void 0:e.fromLocationName} → ${(t=App.state.correctionData)==null?void 0:t.toLocationName}</p>
                <p class="mb-2"><strong>기존 설정 시간:</strong> ${(a=App.state.correctionData)==null?void 0:a.existingTime}분</p>
                <p class="text-lg font-semibold text-indigo-600 dark:text-indigo-400"><strong>측정된 시간:</strong> ${(s=App.state.correctionData)==null?void 0:s.measuredTime}분</p>
            `,buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-save-correction"},{class:"bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600",text:"새 시간으로 저장",action:"confirm-save-correction"}]})},Ut=function(){return c(this,b,D).call(this,{show:App.state.showSendSmsConfirmationModal,title:"문자 메시지 발송",textAlign:"text-left",body:`
                <p class="text-center mb-6">출발 메시지를 발송하시겠습니까?</p>
                <div class="flex items-center">
                    <input type="checkbox" id="always-send-sms-checkbox" class="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600">
                    <label for="always-send-sms-checkbox" class="ml-2 block text-sm text-gray-900 dark:text-gray-200">다시 묻지 않고 항상 발송</label>
                </div>
            `,buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-send-sms"},{class:"bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600",text:"발송",action:"confirm-send-sms"}]})},zt=function(){if(!App.state.showSendDepartureSmsModal||!App.state.departureSmsData)return"";const e=App.state.departureSmsData.name,t=App.state.departureSmsMessage||`[배송알림] 지금 ${e}(으)로 출발합니다.`;return c(this,b,D).call(this,{show:!0,title:"출발 문자 발송 확인",body:`
                <p class="mb-2">'<strong>${e}</strong>'(으)로 출발 문자를 발송하시겠습니까?</p>
                <textarea class="w-full p-2 border rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-sm focus:ring-indigo-500 focus:border-indigo-500" 
                          rows="3"
                          oninput="App.actions.updateDepartureSmsMessage(event, this)">${t}</textarea>
            `,buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"close-all-modals"},{class:"bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600",text:"발송",action:"confirm-send-departure-sms"}]})},Ht=function(){if(!App.state.showAgencySmsTimeModal||!App.state.agencySmsData)return"";const e=new Date,t=`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`;return c(this,b,D).call(this,{show:!0,title:"도착 예정시간 입력",textAlign:"text-left",body:`
                <p class="mb-3">도착 예정시간을 선택하세요. 시간을 입력하지 않고 다음을 누르면 빈 문자로 열립니다.</p>
                <label for="agency-sms-arrival-time" class="block text-sm font-medium mb-1">도착 예정시간</label>
                <input type="time" id="agency-sms-arrival-time" min="${t}" class="w-full p-2 border rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200">
            `,buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-agency-sms-time"},{class:"bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600",text:"다음",action:"continue-agency-sms"}]})},Gt=function(){return c(this,b,D).call(this,{show:App.state.showHardReloadModal,title:"앱 강제 새로고침",body:"<p>모든 캐시를 지우고 앱을 완전히 새로고침합니다. 저장되지 않은 변경사항이 유실될 수 있습니다. 계속하시겠습니까?</p>",buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"close-all-modals"},{class:"bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600",text:"새로고침",action:"confirm-hard-reload"}]})},Vt=function(){return c(this,b,D).call(this,{show:App.state.showApplyCameraDataModal,title:"스케줄 적용",body:"<p>배차표 분석 결과를 현재 스케줄에 적용하시겠습니까? 기존에 입력된 모든 경유지는 삭제됩니다.</p>",buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-apply-camera-data"},{class:"bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600",text:"확인",action:"confirm-apply-camera-data"}]})},Wt=function(){var e;return c(this,b,D).call(this,{show:App.state.showDirectionsModal,title:"내비게이션 앱 선택",textAlign:"text-left",body:`
                <p class="text-center mb-4">"<strong>${((e=App.state.directionsInfo)==null?void 0:e.destinationName)||""}</strong>"(으)로 길안내를 시작할 앱을 선택하세요.</p>
                <div class="flex items-center justify-center mb-6">
                    <input type="checkbox" id="always-use-nav-app" class="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600">
                    <label for="always-use-nav-app" class="ml-2 block text-sm text-gray-900 dark:text-gray-200">항상 이 앱 사용</label>
                </div>
            `,buttons:[{class:"w-full bg-yellow-300 text-black font-bold py-3 rounded-lg hover:bg-yellow-400 transition-colors",text:"카카오맵",action:"open-kakao-map"},{class:"w-full bg-yellow-400 text-black font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors",text:"카카오내비",action:"open-kakao-navi"},{class:"w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 transition-colors",text:"네이버지도",action:"open-naver-map"},{class:"w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition-colors",text:"TMAP",action:"open-tmap"},{class:"w-full bg-sky-500 text-white font-bold py-3 rounded-lg hover:bg-sky-600 transition-colors",text:"아틀란",action:"open-atlan"},{class:"w-full bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500 col-span-2",text:"취소",action:"close-all-modals"}]})},qt=function(){return c(this,b,D).call(this,{show:App.state.showCompleteScheduleModal,title:"스케줄 완료",body:"<p>스케줄을 완료 처리하시겠습니까? 완료된 스케줄은 편집할 수 없습니다.</p>",buttons:[{class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500",text:"취소",action:"cancel-complete-schedule"},{class:"bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600",text:"완료",action:"confirm-complete-schedule"}]})},Jt=function(){if(!App.state.showGroupModal)return"";const e=App.state.selectedStopsForGrouping,t=App.state.editableStops.filter(i=>e.has(String(i.id))),a=t.map(i=>{const n=App.state.cache.agenciesMap.get(i.agencyId),l=n?n.name:"알 수 없음",d=!!i.groupId;return`
                <div class="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded mb-1">
                    <span class="text-sm text-gray-700 dark:text-gray-200">${l}</span>
                    <span class="text-xs ${d?"text-indigo-600 dark:text-indigo-400":"text-gray-500 dark:text-gray-400"}">
                        ${d?"그룹됨":"미그룹"}
                    </span>
                </div>
            `}).join(""),s=t.filter(i=>i.groupId).length,r=t.filter(i=>!i.groupId).length;return`
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay">
                <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
                    <h3 class="text-lg font-bold mb-4">그룹 관리 (${e.size}개 선택)</h3>
                    
                    <div class="mb-4 text-sm text-gray-600 dark:text-gray-300">
                        <p>모달을 닫지 않고 체크박스를 추가로 선택할 수 있습니다.</p>
                        <div class="flex gap-4 mt-2">
                            <span class="text-indigo-600 dark:text-indigo-400">그룹됨: ${s}개</span>
                            <span class="text-gray-500 dark:text-gray-400">미그룹: ${r}개</span>
                        </div>
                    </div>

                    <div class="mb-4 max-h-48 overflow-y-auto">
                        ${a}
                    </div>

                    <div class="grid grid-cols-2 gap-2">
                        <button data-action="group-selected-stops" class="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-bold">
                            묶기
                        </button>
                        <button data-action="ungroup-selected-stops" class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 font-bold">
                            해제
                        </button>
                    </div>
                    
                    <button data-action="close-group-modal" class="mt-2 w-full bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500">
                        취소
                    </button>
                </div>
            </div>
        `},Kt=function(){if(!App.state.showAgencySelectorModal)return"";const e=App.state.agencySelectorSearchQuery||"",t=App.state.agencies.filter(r=>!r.isDeleted),a=e?t.filter(r=>App.utils.matchText(r.name,e)):t,s=a.sort((r,i)=>(r.priority??99)-(i.priority??99)||r.name.localeCompare(i.name,"ko-KR")).map(r=>`
                <button data-action="select-agency-from-modal" 
                        data-agency-id="${r.id}" 
                        class="block w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-700 rounded">
                    ${r.name}
                </button>
            `).join("");return`
            <div class="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay">
                <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto touch-manipulation">
                    <h3 class="text-lg font-bold mb-4">대리점 선택</h3>
                    
                    <div class="mb-4">
                        <input type="text" 
                               id="agency-modal-search-input"
                               placeholder="대리점 검색 (초성)" 
                               value="${e}" 
                               oninput="App.state.agencySelectorSearchQuery = this.value; document.getElementById('agency-modal-list').innerHTML = App.getAgencyModalListContent();"
                               inputmode="search"
                               autocomplete="off"
                               autocapitalize="off"
                               spellcheck="false"
                               class="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm min-h-[44px]">
                    </div>

                    <div id="agency-modal-list" class="mb-4 max-h-60 overflow-y-auto rounded-md border border-gray-300 dark:border-gray-600 p-2 space-y-1 bg-white dark:bg-gray-700">
                        <button data-action="select-agency-from-modal" 
                                data-agency-id="" 
                                class="block w-full text-left px-3 py-2 text-sm text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-700 rounded min-h-[44px] touch-manipulation">
                            - 대리점 선택 해제 -
                        </button>
                        ${a.length>0?s:'<div class="px-3 py-2 text-sm text-gray-500">결과 없음</div>'}
                    </div>
                    
                    <button data-action="close-agency-selector-modal" class="w-full bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500 min-h-[44px] touch-manipulation">
                        취소
                    </button>
                </div>
            </div>
        `},Yt=function(){return c(this,b,D).call(this,{show:App.state.showAdminPasswordModal,title:"관리자 모드",body:`
                <div class="space-y-4">
                    <p class="text-sm text-gray-600 dark:text-gray-300">관리자 비밀번호를 입력하세요.</p>
                    <input type="password" id="admin-password-input"
                           placeholder="비밀번호"
                           class="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm min-h-[44px]">
                </div>
            `,buttons:[{action:"cancel-admin-password",text:"취소",class:"bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-400 dark:hover:bg-gray-500"},{action:"confirm-admin-password",text:"확인",class:"bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"}]})},O(Ne,b);var ce,Qt;class Oe{static show(e,t="info",a=3e3){App.state.notificationTimer&&clearTimeout(App.state.notificationTimer),App.state.notification={message:e,type:t},this.update(),App.state.notificationTimer=setTimeout(()=>{this.hide()},a)}static hide(){var t;const e=(t=document.getElementById("notification-container"))==null?void 0:t.firstElementChild;e?(e.classList.add("hide"),setTimeout(()=>{App.state.notification=null,this.update()},300)):(App.state.notification=null,this.update())}static update(){const e=document.getElementById("notification-container");e&&(e.innerHTML=App.state.notification?this.render():"")}static render(){if(!App.state.notification)return"";const{message:e,type:t}=App.state.notification;return`
            <div class="px-4 py-2 rounded-lg text-white font-medium shadow-lg notification text-center ${c(this,ce,Qt).call(this,t)}">
                ${e}
            </div>
        `}}ce=new WeakSet,Qt=function(e){const t={success:"bg-green-500",error:"bg-red-500",warning:"bg-yellow-500",info:"bg-blue-500"};return t[e]||t.info},O(Oe,ce);function R(o,e="info",t=3e3){Oe.show(o,e,t)}function ma(){Oe.update()}function ha(){if(App.state.isCourseManagerOpen){const o=document.getElementById("course-manager-list");o&&(o.innerHTML=Ie.renderListContent())}if(App.state.activeAgencySelectorStopId!==null&&Te.updateList(),de.update(),App.state.viewMode==="settings")switch(App.state.activeTab){case"agencies":_e.updateList();break;case"courses":Ee.updateList();break;case"drivers":Le.updateList();break;case"system":Re.updateGlobalFontSizeDisplay();break}Ne.update(),ma()}function ba(){Ue(document.documentElement,App.state.globalFontSize);const o=document.querySelector("h1");if(o&&o.textContent.includes("배송 스케줄러")&&!o.querySelector('[data-action="request-hard-reload"]')){o.style.display="flex",o.style.alignItems="center",o.style.gap="0.5rem";const e=document.createElement("button");e.dataset.action="request-hard-reload",e.className="p-1 rounded-full text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500",e.title="캐시 지우고 새로고침 (Ctrl+F5)",e.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7V9a1 1 0 01-2 0V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13V11a1 1 0 112 0v6a1 1 0 01-1 1h-6a1 1 0 110-2h2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clip-rule="evenodd" />
        </svg>`,o.appendChild(e)}}function ya(){if(!("serviceWorker"in navigator))return;let o;navigator.serviceWorker.addEventListener("controllerchange",e=>{o||(o=!0,console.log("컨트롤러가 변경되었습니다. 페이지를 새로고침합니다..."),sessionStorage.setItem("app_reloading_for_update","true"),window.location.reload())}),window.addEventListener("load",async()=>{if(window.location.hostname.includes("ngrok")||window.location.hostname==="localhost"||window.location.protocol==="file:"){console.log("개발 환경에서 Service Worker를 비활성화합니다.");return}navigator.serviceWorker.register("./service-worker.js",{type:"module"}).then(t=>{console.log("Service Worker registered with scope:",t.scope),t.addEventListener("updatefound",()=>{const a=t.installing;a&&(console.log("새로운 서비스 워커를 발견했습니다. 설치 중..."),a.addEventListener("statechange",()=>{a.state==="installed"&&navigator.serviceWorker.controller&&(console.log("새로운 서비스 워커가 설치되었습니다. 업데이트 알림을 표시합니다."),xa())}))})}).catch(t=>{t.message.includes("MIME type")?(console.error("Service Worker 등록 실패: 서버가 올바른 JavaScript 파일을 반환하지 않았습니다. (MIME type error). 로컬 서버가 정상적으로 실행 중인지, service-worker.js 파일 경로가 올바른지 확인하세요.",t),R("오프라인 캐시 기능 초기화에 실패했습니다. 개발 환경을 확인해주세요.","warning")):console.error("Service Worker 등록 실패:",t)})})}function xa(o){R("새로운 버전이 있습니다. 업데이트 버튼을 눌러주세요.","info",0)}const g={state:je,utils:F,calculations:_,services:{storage:new la,db:new ga,geolocation:new ca,supabaseStorage:new ae},updateLoginStatusDisplay(){const o=document.getElementById("login-status-display");o&&(this.state.currentUser?o.innerHTML=`
                    <span class="text-sm font-medium text-gray-600 dark:text-gray-300">로그인됨:</span>
                    <span class="text-sm font-bold text-indigo-700 dark:text-indigo-200">${this.state.currentUser.email}</span>
                    <button data-action="supabaseSignOut" class="ml-2 text-xs text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300">로그아웃</button>
                `:o.innerHTML='<span class="text-sm font-medium text-gray-600 dark:text-gray-300">로그아웃됨</span>')},getters:{getRotationsForDay(){return _.getRotationsForDay(g.state.editableStops,g.state.courses,g.state.selectedCourseOrder)},activeAgencies(){return g.state.agencies.filter(o=>!o.isDeleted)}},showLoadingOverlay(o="로딩 중..."){let e=document.getElementById("loading-overlay");e||(e=document.createElement("div"),e.id="loading-overlay",e.className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]",e.innerHTML=`
                <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl flex items-center space-x-4">
                    <svg class="animate-spin h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span id="loading-message" class="text-lg font-medium text-gray-700 dark:text-gray-200">${o}</span>
                </div>
            `,document.body.appendChild(e)),e.style.display="flex";const t=document.getElementById("loading-message");t&&(t.textContent=o)},hideLoadingOverlay(){const o=document.getElementById("loading-overlay");o&&(o.style.display="none")},async init(){try{console.log("🚀 배송 스케줄러 앱 초기화 중...");const o=localStorage.getItem("logistics_device_id"),e=!o,t=o||(globalThis.crypto&&crypto.randomUUID?crypto.randomUUID():`device-${Date.now()}-${Math.random().toString(16).slice(2)}`);if(localStorage.setItem("logistics_device_id",t),this.state.deviceId=t,globalThis.__logisticsDeviceId=t,ya(),this.state.isMobile=this.detectMobile(),await this.loadInitialData(),this.services&&this.services.storage&&this.services.storage.loadSupabaseUrl){const r=this.services.storage.loadSupabaseUrl(),i=this.services.storage.loadSupabaseAnonKey(),n=this.services.storage.loadSupabaseEnabled();this.state.supabaseUrl=r||this.state.supabaseUrl,this.state.supabaseAnonKey=i||this.state.supabaseAnonKey,this.state.isSupabaseEnabled=n!==void 0?n:this.state.isSupabaseEnabled}else console.warn("Storage service not available, skipping Supabase initialization");if(this.services&&this.services.storage&&(this.state.globalFontSize=this.services.storage.normalizeGlobalFontSize(this.services.storage.loadGlobalFontSize())),this.state.isSupabaseEnabled&&this.state.supabaseUrl&&this.state.supabaseAnonKey)if(sa(this.state.supabaseUrl,this.state.supabaseAnonKey)){console.log("✅ Supabase 클라우드 동기화 활성화됨");const i=await H.getCurrentUser();if(i){this.state.currentUser=i,console.log("✅ 자동 로그인됨:",i.email);const n=this.services.supabaseStorage,l=await n.getActiveRevision();if(l)console.log("활성 개정이 있어서 Supabase에서 데이터를 불러옵니다:",l.name),await this.loadFromSupabase();else{console.log("활성 개정이 없어서 기존 개정을 확인합니다.");const d=await n.loadRevisions();if(d.length>0){const m=d[0];await n.setActiveRevision(m.id),console.log("✅ 기존 개정을 활성화했습니다:",m.name),await this.loadFromSupabase()}else{const m=await n.createRevision("초기 개정","자동 생성된 첫 번째 개정");m&&(await n.setActiveRevision(m.id),console.log("✅ 첫 번째 개정이 자동 생성되었습니다:",m.name))}}}await this.setupRealtimeSync()}else console.warn("⚠️ Supabase 초기화 실패, 로컬 스토리지 모드로 작동"),this.state.isSupabaseEnabled=!1;await he.init(),this.state.appVersion=he.currentVersion,await this.restoreSessionState();const a=localStorage.getItem("logistics_auth_prompt_seen")==="true",s=this.state.supabaseUrl&&this.state.supabaseUrl!=="YOUR_SUPABASE_URL"&&this.state.supabaseAnonKey&&this.state.supabaseAnonKey!=="YOUR_SUPABASE_ANON_KEY";e&&!a&&!this.state.currentUser&&s&&(this.state.showAuthModal=!0,localStorage.setItem("logistics_auth_prompt_seen","true")),this.setInitialDate(),this.updateLoginStatusDisplay(),this.selectDateAndLoad(this.state.selectedDate),this.loadHistory(),ba(),Ue(document.documentElement,this.state.globalFontSize),await this.initEventHandling(),document.addEventListener("visibilitychange",async()=>{this.state.isGpsAutoRecordEnabled&&(this.state.wakeLockSentinel===null||document.visibilityState==="hidden")&&await this.requestWakeLock()}),window.addEventListener("pagehide",async()=>{this.state.isGpsAutoRecordEnabled&&await this.requestWakeLock()}),this.actions.triggerAutoBackup("appInit"),this.startUpdateTimer(),sessionStorage.getItem("app_reloading_for_update")==="true"&&(sessionStorage.removeItem("app_reloading_for_update"),setTimeout(()=>{R(`앱이 v${this.state.appVersion}(으)로 업데이트되었습니다.`,"success",5e3)},500)),this.state.isGpsAutoRecordEnabled&&this.startGpsWatching(),this.initNetworkMonitoring(),this.state.isSupabaseEnabled&&this.startPeriodicSync(),window.addEventListener("beforeunload",()=>{this.cleanupSyncResources()}),window.addEventListener("pagehide",()=>{this.cleanupSyncResources()}),console.log("✅ 앱 초기화 완료")}catch(o){console.error("❌ 앱 초기화 실패:",o),R("앱 초기화에 실패했습니다.","error")}},detectMobile(){return/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<768},startUpdateTimer(){"serviceWorker"in navigator&&setInterval(async()=>{if(navigator.onLine)try{await(await navigator.serviceWorker.ready).update(),console.log("🔄 백그라운드 업데이트 확인 완료")}catch(o){console.error("자동 업데이트 확인 실패:",o)}},36e5)},async loadInitialData(){var s,r;this.state.agencies=this.services.storage.loadAgencies(),this.state.courses=this.services.storage.loadCourses(),this.state.drivers=this.services.storage.loadDrivers(),this.state.travelTimes=this.services.storage.loadTravelTimes();const o=this.services.storage.loadColumnWidths();o&&(this.state.columnWidths={...this.state.columnWidths,...o}),this.state.showMessageArrivalTime=this.services.storage.loadShowMessageArrivalTime(),this.state.preferredNavApp=this.services.storage.loadPreferredNavApp(),this.state.driverName=this.services.storage.loadDriverName(),this.state.messageFontSize=parseInt(this.services.storage.loadMessageFontSize()),this.state.googleMapsApiKey=this.services.storage.loadGoogleMapsApiKey()||"AIzaSyAAosGgctO5t8FncQ29g-i4QOXvISLs0-M",this.state.globalFontSize=parseInt(this.services.storage.loadGlobalFontSize()),this.state.isAutoSmsOnDepartureEnabled=this.services.storage.loadAutoSmsOnDepartureEnabled(),this.state.isAutoNavigationOnDepartureEnabled=this.services.storage.loadAutoNavigationOnDepartureEnabled(),this.state.isGpsAutoRecordEnabled=this.services.storage.loadGpsAutoRecordEnabled();const e=this.services.storage.loadVehicleLog();if(e&&(this.state.vehicleLog={...this.state.vehicleLog,...e,mileage:e.mileage||this.state.vehicleLog.mileage,maintenance:e.maintenance||this.state.vehicleLog.maintenance,settings:{...this.state.vehicleLog.settings,...e.settings||{},maintenanceIntervals:{...this.state.vehicleLog.settings.maintenanceIntervals,...((s=e.settings)==null?void 0:s.maintenanceIntervals)||{}},customCategories:((r=e.settings)==null?void 0:r.customCategories)||[]}}),this.state.vehicleLog.settings.customCategories&&this.state.vehicleLog.settings.customCategories.length>0){const n=this.state.vehicleLog.settings.customCategories.filter(m=>!te.includes(m)),l=this.state.vehicleLog.settings.deletedDefaultCategories||[],d=te.filter(m=>!l.includes(m));this.state.maintenanceCategories=[...d,...n,"기타"],n.forEach(m=>{this.state.vehicleLog.settings.maintenanceIntervals[m]===void 0&&(this.state.vehicleLog.settings.maintenanceIntervals[m]=0)})}else{const i=this.state.vehicleLog.settings.deletedDefaultCategories||[],n=te.filter(l=>!i.includes(l));this.state.maintenanceCategories=[...n,"기타"]}const t=this.services.storage.loadTheme();t&&(this.state.theme=t,this.applyTheme(t));const a=this.services.storage.loadAutoBackupSettings();this.state.isAutoBackupEnabled=a.enabled,this.state.autoBackupTrigger=a.trigger,this.state.lastAutoBackupDate=a.lastDate,this.buildCache()},buildCache(){this.state.cache.agenciesMap=new Map(this.state.agencies.filter(o=>!o.isDeleted).map(o=>[o.id,o])),this.state.cache.coursesMap=new Map(this.state.courses.map(o=>[o.id,o]))},async restoreSessionState(){try{const o=await this.services.db.loadSessionState();o&&(["viewMode","activeTab","agencySettingsCourseFilterId","agencySort","courseSort","isCourseManagerOpen","messagePreviewFilterCourseId","isCorrectionModeActive","historySelectedMonth","selectedVehicleLogMonth","vehicleLogSelectedYear","vehicleLogFilterMode"].forEach(t=>{o[t]!==void 0&&(this.state[t]=o[t])}),this.state.showRestoreModal=!1,console.log("✅ 세션 상태 복원 완료"))}catch(o){console.warn("⚠️ 세션 상태 복원 실패:",o)}},setInitialDate(){const o=new Date;new Date().getHours()>=18&&o.setDate(o.getDate()+1),this.state.selectedDate=F.formatDate(o)},async startGpsWatching(){var o;if(this.state.isGpsAutoRecordEnabled){if(!window.isSecureContext){console.warn("GPS 기능은 보안 연결(HTTPS)에서만 사용할 수 있습니다."),this.state.isGpsAutoRecordEnabled=!1;return}try{const e=this.services.geolocation.startWatching(t=>this.actions.handleGpsUpdate(t),t=>{console.error("GPS 위치 추적 오류:",t),t.code===1&&(this.state.isGpsAutoRecordEnabled=!1,this.services.storage.saveGpsAutoRecordEnabled(!1),this.render())});this.state.gpsWatcherId=e,console.log("GPS 자동 기록 감시 시작됨"),this.requestWakeLock(),(o=this.actions)==null||o.ensureGpsTravelTimeRecording(),this.render()}catch(e){console.error("GPS 시작 실패:",e),this.state.isGpsAutoRecordEnabled=!1,this.services.storage.saveGpsAutoRecordEnabled(!1)}}},async requestWakeLock(){if("wakeLock"in navigator)try{if(this.state.wakeLockSentinel)return;this.state.wakeLockSentinel=await navigator.wakeLock.request("screen"),console.log("Wake Lock active"),this.state.wakeLockSentinel.addEventListener("release",()=>{console.log("Wake Lock released"),this.state.wakeLockSentinel=null})}catch(o){console.warn(`Wake Lock unavailable: ${o.name}, ${o.message}`)}},releaseWakeLock(){this.state.wakeLockSentinel&&(this.state.wakeLockSentinel.release(),this.state.wakeLockSentinel=null)},async initEventHandling(){const{initEventHandlers:o,ActionHandlers:e,initDragDropHandlers:t,initResizeHandlers:a}=await oa(async()=>{const{initEventHandlers:r,ActionHandlers:i,initDragDropHandlers:n,initResizeHandlers:l}=await import("./index-B7m52LP6.js");return{initEventHandlers:r,ActionHandlers:i,initDragDropHandlers:n,initResizeHandlers:l}},[]);this.actions=e,o(),t(),a();const s=document.getElementById("scroll-to-top-btn");s&&(window.addEventListener("scroll",()=>{window.scrollY>200?s.classList.remove("hidden"):s.classList.add("hidden")}),s.addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"})}))},applyTheme(o){this.state.theme=o,o==="dark"?document.documentElement.classList.add("dark"):document.documentElement.classList.remove("dark"),this.services.storage.saveTheme(o)},isScheduleDatePastOrToday(o){if(!o)return!1;const e=new Date;e.setHours(0,0,0,0);const t=new Date(o);return Number.isNaN(t.getTime())?!1:(t.setHours(0,0,0,0),t.getTime()<=e.getTime())},maybeAutoCompleteSchedule(){if(this.state.isCompleted||this.state.isEditingLocked||this.state.isEditingUnlocked)return;if(!this.state.editableStops||this.state.editableStops.length===0){this.state.isCompleted=!1;return}if(!this.isScheduleDatePastOrToday(this.state.selectedDate)){this.state.isCompleted=!1,this.state.isEditingLocked=!1;return}if(!(new Date().getHours()>=18))return;const t=[...new Set(this.state.editableStops.filter(s=>s.courseId!==null&&s.courseId!==void 0).map(s=>Number(s.courseId)))];if(t.length===0){this.state.isCompleted=!1;return}this.state.isGpsAutoRecordEnabled&&t.some(s=>!this.state.courseCompletionStatus[s])||!this.state.editableStops.some(s=>s.manualArrivalTime||s.manualDepartureTime||s.actualWorkTimeInSeconds!==void 0&&s.actualWorkTimeInSeconds!==null||s.arrivalTimeInSeconds!==void 0&&s.arrivalTimeInSeconds!==null||s.departureTimeInSeconds!==void 0&&s.departureTimeInSeconds!==null)||(this.state.isCompleted=!0,this.state.isEditingLocked=!0,this.state.courseCompletionStatus={...this.state.courseCompletionStatus,...Object.fromEntries(t.map(s=>[s,!0]))},this.debouncedSave(),R("스케줄이 자동 완료 처리되었습니다.","info"))},render(){var o;try{this.maybeAutoCompleteSchedule(),(o=this.actions)==null||o.ensureGpsTravelTimeRecording();const e=this._lastCourseManagerState!==this.state.isCourseManagerOpen,t=this._lastIsCompleted!==this.state.isCompleted,a=this._lastIsEditingLocked!==this.state.isEditingLocked,s=this._lastCurrentUser!==this.state.currentUser;this.state.lastViewMode!==this.state.viewMode||e||t||a||s?(this.updateView(),this.state.lastViewMode=this.state.viewMode,this._lastCourseManagerState=this.state.isCourseManagerOpen,this._lastIsCompleted=this.state.isCompleted,this._lastIsEditingLocked=this.state.isEditingLocked,this._lastCurrentUser=this.state.currentUser):this.partialUpdate(),this.updateModals(),ha(),this.updateLastSaved(),this.updateCourseDisplay(),this.updateFullscreenButton(),this.updateSelectedDateInput(),this.updateFloatingGpsButton(),this.checkMaintenanceAlerts()}catch(e){console.error("❌ 렌더링 오류:",e)}},checkMaintenanceAlerts(){if(this.state.viewMode!=="schedule"||this.state._maintenanceAlertsShown)return;const o=_.calculateMaintenanceAlerts(this.state.vehicleLog,this.state.maintenanceCategories);if(o.length===0)return;const e=o.filter(a=>a.overallStatus==="urgent").map(a=>{const s=a.kmStatus==="urgent"?`${Math.abs(a.kmRemaining)}km 초과`:"교체 기한 만료";return`${a.category}(${s})`}),t=o.filter(a=>a.overallStatus==="warning").map(a=>{const s=a.kmRemaining>0?`${a.kmRemaining}km 남음`:"시기 임박";return`${a.category}(${s})`});e.length>0&&R(`⚠️ 정비 지연: ${e.join(", ")} 교체가 필요합니다!`,"error",1e4),t.length>0&&R(`ℹ️ 정비 임박: ${t.join(", ")} 시기가 다가옵니다.`,"warning",8e3),this.state._maintenanceAlertsShown=!0},partialUpdate(){switch(this.state.viewMode){case"schedule":pe.updateScheduleContent();break;case"settings":me.updateContent();break;case"history":this.updateView();break;case"vehicleLog":this.updateView();break}},updateView(){const o=document.getElementById("content-container");if(!o)return;let e="";switch(this.state.viewMode){case"schedule":e=pe.render();break;case"settings":e=me.render();break;case"history":e=$t.render();break;case"manual":e=ua.render();break;case"vehicleLog":e=pa.render();break;case"analysis":e=`<div class="w-full h-[calc(100vh-180px)] min-h-[600px] bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                            <iframe src="Camera202.html?v=${this.state.appVersion}&t=${Date.now()}" class="w-full h-full border-0" title="파일 분석"></iframe>
                        </div>`;break}o.innerHTML=e,["schedule","settings","history","manual","vehicleLog","analysis"].forEach(a=>{const s=document.getElementById(`${a}-view-btn`);s&&(this.state.viewMode===a?(s.classList.add("bg-indigo-100","text-indigo-700","dark:bg-indigo-900","dark:text-indigo-200"),s.classList.remove("text-gray-500","dark:text-gray-400")):(s.classList.remove("bg-indigo-100","text-indigo-700","dark:bg-indigo-900","dark:text-indigo-200"),s.classList.add("text-gray-500","dark:text-gray-400")))}),this.state.viewMode==="schedule"?pe.updateScheduleContent():this.state.viewMode==="settings"?me.updateContent():this.state.viewMode},updateFloatingGpsButton(){const o="floating-gps-container";let e=document.getElementById(o);if(this.state.viewMode!=="schedule"){e&&e.remove();return}if(!e){e=document.createElement("div"),e.id=o,e.className="fixed z-50 flex items-center justify-center w-16 h-16 rounded-full shadow-2xl cursor-move transition-all duration-300 border-4 select-none active:scale-95";const s=localStorage.getItem("gpsButtonPosition");if(s)try{const{bottom:x,right:u}=JSON.parse(s);e.style.bottom=`calc(${x} + env(safe-area-inset-bottom))`,e.style.right=`calc(${u} + env(safe-area-inset-right))`}catch{e.style.bottom="calc(5rem + env(safe-area-inset-bottom))",e.style.right="calc(1rem + env(safe-area-inset-right))"}else e.style.bottom="calc(5rem + env(safe-area-inset-bottom))",e.style.right="calc(1rem + env(safe-area-inset-right))";e.innerHTML=`
                <div class="flex flex-col items-center justify-center pointer-events-none">
                    <div class="text-sm font-black tracking-tighter">GPS</div>
                    <div class="text-[10px] font-bold mt-[-2px] status-text">OFF</div>
                </div>
            `,document.body.appendChild(e);let r=!1,i,n,l,d,m=!1;const y=(x,u)=>{r=!0,m=!1,i=x,n=u;const p=e.getBoundingClientRect();l=window.innerWidth-p.right,d=window.innerHeight-p.bottom,e.style.transition="none"},h=(x,u)=>{if(!r)return;const p=i-x,v=n-u;(Math.abs(p)>5||Math.abs(v)>5)&&(m=!0),e.style.right=`${l+p}px`,e.style.bottom=`${d+v}px`},w=()=>{if(r&&(r=!1,e.style.transition="",localStorage.setItem("gpsButtonPosition",JSON.stringify({bottom:e.style.bottom,right:e.style.right})),!m)){const x=!this.state.isGpsAutoRecordEnabled;this.actions.toggleGpsAutoRecord(null,{checked:x})}};e.addEventListener("mousedown",x=>y(x.clientX,x.clientY)),window.addEventListener("mousemove",x=>h(x.clientX,x.clientY)),window.addEventListener("mouseup",w),e.addEventListener("touchstart",x=>y(x.touches[0].clientX,x.touches[0].clientY),{passive:!1}),window.addEventListener("touchmove",x=>{r&&(x.preventDefault(),h(x.touches[0].clientX,x.touches[0].clientY))},{passive:!1}),window.addEventListener("touchend",w)}const t=this.state.isGpsAutoRecordEnabled,a=e.querySelector(".status-text");e.classList.remove("bg-white","dark:bg-gray-800","text-gray-500","dark:text-gray-400","border-gray-200","dark:border-gray-600","bg-blue-600","text-white","border-blue-400","shadow-blue-500/50","shadow-xl"),t?(e.classList.add("bg-blue-600","text-white","border-blue-400","shadow-blue-500/50"),a&&(a.textContent="ON")):(e.classList.add("bg-white","dark:bg-gray-800","text-gray-500","dark:text-gray-400","border-gray-200","dark:border-gray-600","shadow-xl"),a&&(a.textContent="OFF"))},updateModals(){const o=document.getElementById("modals-container");o&&(o.innerHTML=Ne.render())},updateLastSaved(){const o=document.getElementById("last-saved-info");o&&this.state.lastSaved&&(o.textContent=this.state.lastSaved)},updateCourseDisplay(){const o=document.getElementById("course-name-display");if(o){const t=this.getters.getRotationsForDay().map(a=>a.course.name).filter(Boolean);t.length===0?o.textContent="스케줄 없음":t.length===1?o.textContent=t[0]:o.textContent=`${t.length}회전`}},updateFullscreenButton(){const o=!!document.fullscreenElement,e=document.getElementById("fullscreen-toggle");e&&(e.textContent=o?"전체화면 종료":"전체화면")},updateSelectedDateInput(){const o=document.getElementById("selected-date");o&&o.value!==this.state.selectedDate&&(o.value=this.state.selectedDate)},async saveSchedule(o=!1){if(this.state.viewMode==="history"||this.state.syncInProgress)return;const e={stops:this.state.editableStops.map(s=>({id:s.id,agencyId:s.agencyId,courseId:s.courseId,actualWorkTimeInSeconds:s.actualWorkTimeInSeconds,groupId:s.groupId})),departureTimes:this.state.departureTimesByCourse,additionalMessages:this.state.additionalMessagesByCourse,courseNotes:{...this.state.courseNotesByCourse},courseCompletionStatus:this.state.courseCompletionStatus,selectedCourseOrder:this.state.selectedCourseOrder,lastModified:new Date().toISOString(),isCompleted:this.state.isCompleted,isEditingUnlocked:this.state.isEditingUnlocked,deviceId:this.state.deviceId||globalThis.__logisticsDeviceId,updatedAt:new Date().toISOString()},t=new Date().toISOString();this.state.lastAppliedRemoteUpdateAt=t,await this.services.storage.saveSchedule(this.state.selectedDate,e).catch(s=>{console.error("로컬/클라우드 스케줄 저장 실패:",s)});const a=o?"자동":"수동";this.state.lastSaved=`${a} 저장: ${new Date().toLocaleTimeString("ko-KR")}`,this.updateLastSaved(),this.actions&&this.actions.triggerAutoBackup&&this.actions.triggerAutoBackup("saveSchedule"),this.state._lastSavedEditableStopsSnapshot=JSON.parse(JSON.stringify(this.state.editableStops)),this.loadHistory(),this.state.viewMode==="history"&&this.render()},debouncedSave(o=!1){if(!(this.state.viewMode==="history"||this.state.draggedStopId!==null||this.state.isEditingLocked)){if(!o&&JSON.stringify(this.state.editableStops)===JSON.stringify(this.state._lastSavedEditableStopsSnapshot)){this.state.lastSaved="변경사항 없음",this.updateLastSaved();return}this.state.lastSaved="변경사항 감지됨...",this.updateLastSaved(),this.state.autoSaveTimer&&clearTimeout(this.state.autoSaveTimer),this.state.autoSaveTimer=setTimeout(()=>{this.saveSchedule(!0)},1500)}},debouncedRender(){this.state.autoRenderTimer&&clearTimeout(this.state.autoRenderTimer),this.state.autoRenderTimer=setTimeout(()=>{this.render()},1e3)},async syncSelectedDateScheduleFromSupabase(o){if(!(!C()||!this.state.isSupabaseEnabled||!o))try{const e=await this.services.supabaseStorage.loadScheduleForDate(o);if(!e)return;const t=this.services.storage.loadScheduleForDate(o),a=e.lastModified?new Date(e.lastModified).getTime():0,s=t&&t.lastModified?new Date(t.lastModified).getTime():0;(!t||a>s)&&(this.services.storage.saveSchedule(o,e),this.state.selectedDate===o&&this.loadScheduleForDate(o),console.log("✅ 선택 날짜 원격 스케줄 동기화 완료:",o))}catch(e){console.error("선택 날짜 스케줄 원격 동기화 실패:",e)}},loadScheduleForDate(o){const e=this.services.storage.loadScheduleForDate(o),t=this.isScheduleDatePastOrToday(o);t||(this.state.isCompleted=!1,this.state.isEditingLocked=!1),e?(this.state.editableStops=e.stops.map(a=>{let s={...a,id:a.id??F.generateId(),actualWorkTimeInSeconds:a.actualWorkTimeInSeconds||null,groupId:a.groupId||null};if(s.courseId===void 0&&s.agencyId){const r=this.state.cache.agenciesMap.get(s.agencyId);r&&r.courseIds&&r.courseIds.length>0?s.courseId=r.courseIds[0]:s.courseId=null}return s}),this.state.additionalMessagesByCourse=e.additionalMessages||{},this.state.courseNotesByCourse=e.courseNotes&&typeof e.courseNotes=="object"&&!Array.isArray(e.courseNotes)?e.courseNotes:{},this.state.courseCompletionStatus=e.courseCompletionStatus||{},this.state.selectedCourseOrder=e.selectedCourseOrder||[],this.state.isCompleted=t&&(e.isCompleted||!1),this.state.isEditingUnlocked=e.isEditingUnlocked||!1,this.state.departureTimesByCourse=e.departureTimes||{}):(this.state.editableStops=[],this.state.departureTimesByCourse={},this.state.additionalMessagesByCourse={},this.state.courseNotesByCourse={},this.state.courseCompletionStatus={},this.state.selectedCourseOrder=[],this.state.isCompleted=!1,this.state.isEditingUnlocked=!1),this.state._lastSavedEditableStopsSnapshot=JSON.parse(JSON.stringify(this.state.editableStops))},async selectDateAndLoad(o){this.state.selectedDate=o,await this.syncSelectedDateScheduleFromSupabase(o),this.loadScheduleForDate(o),this.state.lastSaved=null;const e=new Date;e.setHours(0,0,0,0);const t=new Date(o);t.setHours(0,0,0,0);const a=t.getTime()<=e.getTime();if(this.state.isCompleted=a?this.state.isCompleted:!1,this.state.isEditingLocked=a&&!this.state.isEditingUnlocked&&(t.getTime()<e.getTime()||this.state.isCompleted),this.state.activeCorrectionCourseId=null,this.state.correctionStatesByCourse={},this.state.editableStops.length>0){const s=this.services.storage.loadCorrectionState(this.state.selectedDate);if(s&&!this.state.isEditingLocked){if(s.courseId===null){this.services.storage.clearCorrectionState(this.state.selectedDate);return}if(!this.state.cache.coursesMap.has(s.courseId)){this.services.storage.clearCorrectionState(this.state.selectedDate);return}if(Object.values(s.recordedTimes||{}).some(i=>i&&(i.arrival||i.departure))){const i=s.courseId;this.state.activeCorrectionCourseId=i,this.state.correctionStatesByCourse[i]=s}else this.services.storage.clearCorrectionState(this.state.selectedDate)}}this.debouncedSave(),this.render()},loadHistory(){const o=this.services.storage.getSavedScheduleDates();this.state.historySchedules=o.map(e=>{const t=this.services.storage.loadScheduleForDate(e);if(!t||!Array.isArray(t.stops))return null;const a=new Set,s=new Set,r=new Set,i=t.stops.filter(p=>p==null?void 0:p.agencyId);if(i.length===0)return null;i.forEach(p=>{const v=this.state.cache.agenciesMap.get(p.agencyId);if(v&&(s.add(v.name),v.memo&&r.add(v.memo),p.courseId)){a.add(p.courseId);const k=this.state.cache.coursesMap.get(p.courseId);k&&k.memo&&r.add(k.memo)}});const n=[...a].map(p=>{var v;return(v=this.state.cache.coursesMap.get(p))==null?void 0:v.name}).filter(Boolean),l=n.length>0?n.join(", "):"미지정",d=[...s].join(", "),m=[...r].join(" "),y=t.courseNotes&&typeof t.courseNotes=="object"&&!Array.isArray(t.courseNotes)?t.courseNotes:{},h=Object.entries(y).map(([p,v])=>{if(typeof v!="string"||!v.trim())return null;const k=p==="null"?null:this.state.cache.coursesMap.get(Number(p));return{courseName:(k==null?void 0:k.name)||(p==="null"?"코스 미지정":"코스"),text:v.trim()}}).filter(Boolean),w=a.size,x=t.isCompleted||!1;let u=this.calculations.calculateDistanceType(i,a,this.state.courses);return{date:e,agencyNames:d,distanceType:u,courseNames:l,courseNotes:h,turnCount:w,isCompleted:x,searchMetadata:`${e} ${d} ${l} ${m} ${h.map(p=>p.text).join(" ")}`.toLowerCase()}}).filter(Boolean)},async saveSessionState(){try{await this.services.db.saveSessionState(this.state)}catch(o){console.error("세션 상태 저장 실패:",o)}},showNotification(o,e="info",t=1e4){R(o,e,t)},setSyncGuard(o){this.state.syncInProgress=o,globalThis.__appCloudSyncGuard=o,this.services&&this.services.storage&&this.services.storage.setRealtimeUpdate(o)},getClientSyncMetadata(){return{deviceId:this.state.deviceId||globalThis.__logisticsDeviceId||localStorage.getItem("logistics_device_id"),updatedAt:new Date().toISOString()}},shouldSkipRemoteSync(o){var a,s,r,i;if(!o||!o.new)return!0;const e=o.new.device_id||((a=o.new.data)==null?void 0:a.device_id)||o.new.deviceId||((s=o.new.data)==null?void 0:s.deviceId)||o.new.updated_by||null;if(this.state.deviceId&&e&&e===this.state.deviceId)return!0;const t=o.new.updated_at||((r=o.new.data)==null?void 0:r.updated_at)||o.new.lastModified||o.new.updatedAt||((i=o.new.data)==null?void 0:i.updatedAt)||null;return!!(t&&this.state.lastAppliedRemoteUpdateAt&&new Date(t).getTime()<=new Date(this.state.lastAppliedRemoteUpdateAt).getTime())},getRemoteUpdateMetadata(o){var t,a,s,r;const e=(o==null?void 0:o.new)||{};return{deviceId:e.device_id||((t=e.data)==null?void 0:t.device_id)||e.deviceId||((a=e.data)==null?void 0:a.deviceId)||e.updated_by||null,updatedAt:e.updated_at||((s=e.data)==null?void 0:s.updated_at)||e.lastModified||e.updatedAt||((r=e.data)==null?void 0:r.updatedAt)||null}},async setupRealtimeSync(){if(C())try{this.supabaseStorage=new ae,this.realtimeSubscriptions=[];const o=await this.supabaseStorage.subscribeToTable("schedules",t=>{this.handleRealtimeUpdate("schedules",t)});o&&this.realtimeSubscriptions.push(o);const e=await this.supabaseStorage.subscribeToTable("vehicle_logs",t=>{this.handleRealtimeUpdate("vehicle_logs",t)});e&&this.realtimeSubscriptions.push(e),console.log("✅ 실시간 동기화 구독 설정 완료 (스케줄, 차계부)")}catch(o){console.error("실시간 동기화 설정 실패:",o)}},async handleRealtimeUpdate(o,e){var a,s;console.log(`실시간 업데이트 감지: ${o}`,e);const t=this.getRemoteUpdateMetadata(e);if(this.shouldSkipRemoteSync(e)){console.log("실시간 이벤트 무시:",o,{remoteDeviceId:t.deviceId,remoteUpdatedAt:t.updatedAt});return}this.setSyncGuard(!0),this._isRealtimeUpdate=!0;try{const r=this.services.supabaseStorage;switch(o){case"schedules":if(e.new&&e.new.date){const n=e.new.date,l=await r.loadScheduleForDate(n),d=this.services.storage.loadScheduleForDate(n),m=l&&l.lastModified?new Date(l.lastModified).getTime():0,y=d&&d.lastModified?new Date(d.lastModified).getTime():0;l&&(m>y||m===0&&y===0&&l.stops&&l.stops.length>0)?(this.services.storage.saveSchedule(n,l),this.state.selectedDate===n&&(this.loadScheduleForDate(n),this.render()),this.state.lastAppliedRemoteUpdateAt=t.updatedAt||l.lastModified||new Date().toISOString(),console.log("✅ 스케줄 실시간 동기화 완료 (새로운 버전 적용):",n)):m<y&&console.log("⚠️ 스케줄 실시간 동기화 충돌 (로컬 버전 유지):",n)}break;case"vehicle_logs":const i=await r.loadVehicleLog();i&&(this.services.storage.saveVehicleLog(i),this.state.lastAppliedRemoteUpdateAt=t.updatedAt||new Date().toISOString(),this.state.vehicleLog={...this.state.vehicleLog,...i,mileage:i.mileage||this.state.vehicleLog.mileage,maintenance:i.maintenance||this.state.vehicleLog.maintenance,settings:{...this.state.vehicleLog.settings,...i.settings||{},maintenanceIntervals:{...this.state.vehicleLog.settings.maintenanceIntervals,...((a=i.settings)==null?void 0:a.maintenanceIntervals)||{}},customCategories:((s=i.settings)==null?void 0:s.customCategories)||[]}},this.render(),console.log("✅ 차계부 실시간 동기화 완료"));break}}catch(r){console.error("실시간 동기화 실패:",r)}finally{setTimeout(()=>{this._isRealtimeUpdate=!1,this.setSyncGuard(!1)},200)}},cleanupRealtimeSync(){this.realtimeSubscriptions&&(this.realtimeSubscriptions.forEach(o=>{o&&M()&&M().removeChannel(o)}),this.realtimeSubscriptions=[])},async loadFromSupabase(o=!1){this.showLoadingOverlay("클라우드 데이터 동기화 중...");let e=null,t=!1;try{const a=this.services.supabaseStorage;console.log("📥 Supabase에서 데이터 로드 시작..."),this.services.storage.setRealtimeUpdate(!0);const s=await a.getCatalogMigrationState();s!=null&&s.revision_id&&(e=`logistics_catalog_schedule_remap_${s.revision_id}`,t=localStorage.getItem(e)!=="true");const r=await a.loadAgencies();Array.isArray(r)&&(this.showLoadingOverlay("대리점 정보 동기화..."),this.services.storage.saveAgencies(r),this.state.agencies=r,console.log("✅ 대리점 데이터 로드 완료:",r.length,"개"));const i=await a.loadCourses();Array.isArray(i)&&(this.showLoadingOverlay("코스 정보 동기화..."),this.services.storage.saveCourses(i),this.state.courses=i,console.log("✅ 코스 데이터 로드 완료:",i.length,"개"));const n=await a.loadDrivers();n&&n.length>0&&(this.showLoadingOverlay("기사 정보 동기화..."),this.services.storage.saveDrivers(n),this.state.drivers=n,console.log("✅ 기사 데이터 로드 완료:",n.length,"개"));const l=await a.loadVehicleLog();l&&(this.showLoadingOverlay("차계부 정보 동기화..."),this.services.storage.saveVehicleLog(l),console.log("✅ 차계부 데이터 로드 완료"));const d=await a.loadSettings("app_settings");if(d){if(this.showLoadingOverlay("앱 설정 동기화..."),d.columnWidths&&(this.state.columnWidths={...this.state.columnWidths,...d.columnWidths},this.services.storage.saveColumnWidths(d.columnWidths)),d.showMessageArrivalTime!==void 0&&(this.state.showMessageArrivalTime=d.showMessageArrivalTime,this.services.storage.saveShowMessageArrivalTime(d.showMessageArrivalTime)),d.preferredNavApp&&(this.state.preferredNavApp=d.preferredNavApp,this.services.storage.savePreferredNavApp(d.preferredNavApp)),d.driverName&&(this.state.driverName=d.driverName,this.services.storage.saveDriverName(d.driverName)),d.messageFontSize&&(this.state.messageFontSize=d.messageFontSize,this.services.storage.saveMessageFontSize(d.messageFontSize)),d.googleMapsApiKey&&(this.state.googleMapsApiKey=d.googleMapsApiKey,this.services.storage.saveGoogleMapsApiKey(d.googleMapsApiKey)),d.globalFontSize&&(this.state.globalFontSize=this.services.storage.normalizeGlobalFontSize(d.globalFontSize),this.services.storage.saveGlobalFontSize(this.state.globalFontSize)),d.isAutoSmsOnDepartureEnabled!==void 0&&(this.state.isAutoSmsOnDepartureEnabled=d.isAutoSmsOnDepartureEnabled,this.services.storage.saveAutoSmsOnDepartureEnabled(d.isAutoSmsOnDepartureEnabled)),d.isAutoBackupEnabled!==void 0&&(this.state.isAutoBackupEnabled=d.isAutoBackupEnabled),d.autoBackupTrigger&&(this.state.autoBackupTrigger=d.autoBackupTrigger),d.lastAutoBackupDate&&(this.state.lastAutoBackupDate=d.lastAutoBackupDate),d.theme&&(this.state.theme=d.theme,this.services.storage.saveTheme(d.theme),this.applyTheme(d.theme)),d.travelTimes!==void 0&&d.travelTimes!==null){const h={...this.state.travelTimes,...d.travelTimes||{}};this.services.storage.saveTravelTimes(h),this.state.travelTimes=h}d.alwaysSendSms!==void 0&&this.services.storage.setAlwaysSendSms(d.alwaysSendSms),d.isGpsAutoRecordEnabled!==void 0&&(this.state.isGpsAutoRecordEnabled=d.isGpsAutoRecordEnabled,this.services.storage.saveGpsAutoRecordEnabled(d.isGpsAutoRecordEnabled)),console.log("✅ 설정 데이터 로드 완료")}const m=this.services.storage.getSavedScheduleDates().length;if(o||t||m<5){this.showLoadingOverlay("전체 스케줄 동기화..."),console.log("📥",o?"강제 모드":"새로운 단말기 감지","- 모든 스케줄 데이터 로드");const h=await a.getSavedScheduleDates();let w=0;for(const x of h){const u=await a.loadScheduleForDate(x),p=this.services.storage.loadScheduleForDate(x);if(u&&(w+=1),u&&(t||u.stops||u.length>0)){const v=u.lastModified?new Date(u.lastModified).getTime():0,k=p&&p.lastModified?new Date(p.lastModified).getTime():0;t||!p||v>k?(await this.services.storage.saveSchedule(x,u),console.log(`✅ Supabase 스케줄 로드 (${p?"최신 버전 적용":"새로운 데이터 복원"}): ${x}`)):v<k&&console.log(`⚠️ Supabase 스케줄 로드 충돌 (로컬 버전 유지): ${x}`)}}if(t&&w!==Number(s.schedule_count))throw new Error(`마이그레이션된 스케줄을 모두 불러오지 못했습니다. 예상: ${s.schedule_count}, 실제: ${w}`);console.log("✅ 스케줄 데이터 로드 완료 (전체):",h.length,"개")}else{this.showLoadingOverlay("최근 스케줄 동기화..."),console.log("📥 기존 단말기 - 최근 30일 스케줄 데이터 로드");const h=new Date;for(let w=0;w<30;w++){const x=new Date(h);x.setDate(h.getDate()-w);const u=x.toISOString().split("T")[0],p=await a.loadScheduleForDate(u);p&&(p.stops||p.length>0)&&this.services.storage.saveSchedule(u,p)}console.log("✅ 스케줄 데이터 로드 완료 (최근 30일)")}this.buildCache(),console.log("✅ 캐시 재구축 완료"),this.state.selectedDate&&(await this.syncSelectedDateScheduleFromSupabase(this.state.selectedDate),this.loadScheduleForDate(this.state.selectedDate),console.log("✅ 현재 날짜 스케줄 로드 완료:",this.state.selectedDate)),console.log("📥 Supabase 데이터 로드 완료"),t&&e&&localStorage.setItem(e,"true")}catch(a){console.error("❌ Supabase 데이터 로드 실패:",a),R("클라우드 데이터 로드에 실패했습니다.","error")}finally{this.hideLoadingOverlay(),this.services.storage.setRealtimeUpdate(!1)}},updaters:{updateSchedule(){g.state.viewMode==="schedule"&&g.render()},updateSettingsContent(){g.state.viewMode==="settings"&&g.render()},updateMessagePreview(){de.update()}},getAgencyModalListContent(){const o=this.state.agencySelectorSearchQuery||"",e=this.state.agencies.filter(s=>!s.isDeleted),t=o?e.filter(s=>this.utils.matchText(s.name,o)):e,a=t.sort((s,r)=>(s.priority??99)-(r.priority??99)||s.name.localeCompare(r.name,"ko-KR")).map(s=>`
                <button data-action="select-agency-from-modal" 
                        data-agency-id="${s.id}" 
                        class="block w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-700 rounded min-h-[44px] touch-manipulation">
                    ${s.name}
                </button>
            `).join("");return`
            <button data-action="select-agency-from-modal" 
                    data-agency-id="" 
                    class="block w-full text-left px-3 py-2 text-sm text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-700 rounded">
                - 대리점 선택 해제 -
            </button>
            ${t.length>0?a:'<div class="px-3 py-2 text-sm text-gray-500">결과 없음</div>'}
        `},initNetworkMonitoring(){if(!this.state.isSupabaseEnabled){console.log("클라우드 동기화가 비활성화되어 있어 네트워크 모니터링을 건너뜁니다.");return}this.state.isOnline=navigator.onLine,console.log("📡 초기 네트워크 상태:",this.state.isOnline?"온라인":"오프라인"),window.addEventListener("online",()=>{console.log("📡 네트워크 연결 복구됨"),this.state.isOnline=!0,this.handleNetworkRecovery()}),window.addEventListener("offline",()=>{console.log("📡 네트워크 연결 끊김"),this.state.isOnline=!1,this.handleNetworkDisconnection()})},async handleNetworkRecovery(){if(this.state.isSupabaseEnabled){R("네트워크 연결이 복구되었습니다. 동기화를 시작합니다...","info",3e3);try{await this.syncOfflineData(),R("오프라인 데이터 동기화 완료!","success",3e3)}catch(o){console.error("오프라인 동기화 실패:",o),R("동기화 중 오류가 발생했습니다.","error",5e3)}}},handleNetworkDisconnection(){R("네트워크 연결이 끊겼습니다. 오프라인 모드로 작동합니다.","warning",3e3)},async syncOfflineData(){if(!this.state.isSupabaseEnabled||!this.state.currentUser){console.log("클라우드 동기화가 비활성화되어 있거나 로그인되지 않았습니다.");return}console.log("🔄 오프라인 데이터 동기화 시작...");try{const o=new Date,e=[];for(let s=0;s<30;s++){const r=new Date(o);r.setDate(o.getDate()-s);const i=r.toISOString().split("T")[0];e.push(i)}const t=this.services.supabaseStorage;let a=0;for(const s of e){const r=this.services.storage.loadScheduleForDate(s);if(r&&(r.stops||r.length>0)){const i=await t.loadScheduleForDate(s),n=r.lastModified?new Date(r.lastModified).getTime():0,l=i&&i.lastModified?new Date(i.lastModified).getTime():0;!i||n>l?(await t.saveSchedule(s,r),console.log(`📤 스케줄 동기화 (로컬→서버): ${s}`),a++):l>n&&(this.services.storage.saveSchedule(s,i),console.log(`📥 스케줄 동기화 (서버→로컬): ${s}`),a++)}}await this.syncBasicData(t),console.log(`✅ 오프라인 데이터 동기화 완료: ${a}개 스케줄 동기화됨`),this.buildCache(),this.state.selectedDate&&this.loadScheduleForDate(this.state.selectedDate),this.loadHistory()}catch(o){throw console.error("오프라인 동기화 실패:",o),o}},async syncBasicData(o){try{const e=await o.getCatalogMigrationState();if(e!=null&&e.revision_id){const n=`logistics_catalog_schedule_remap_${e.revision_id}`;if(localStorage.getItem(n)!=="true"){await this.loadFromSupabase(!0);return}}const t=await o.loadAgencies();let a=!1;if(Array.isArray(t)){a=JSON.stringify(this.state.agencies)!==JSON.stringify(t),this.state.agencies=t,this.services.storage.setRealtimeUpdate(!0);try{await this.services.storage.saveAgencies(t)}finally{this.services.storage.setRealtimeUpdate(!1)}console.log("📥 대리점 공용/개인 데이터 동기화 완료")}const s=await o.loadCourses();if(Array.isArray(s)){a=a||JSON.stringify(this.state.courses)!==JSON.stringify(s),this.state.courses=s,this.services.storage.setRealtimeUpdate(!0);try{await this.services.storage.saveCourses(s)}finally{this.services.storage.setRealtimeUpdate(!1)}console.log("📥 코스 공용/개인 데이터 동기화 완료")}a&&(this.buildCache(),this.render());const r=this.state.drivers,i=await o.loadDrivers();i&&i.length>0&&(this.state.drivers=this.mergeDataByTimestamp(r,i),this.services.storage.saveDrivers(this.state.drivers),await o.saveDrivers(this.state.drivers),console.log("📤 기사 데이터 동기화 완료"))}catch(e){console.error("기본 데이터 동기화 실패:",e)}},mergeDataByTimestamp(o,e){const t=[...o];new Set(o.map(a=>a.id));for(const a of e){const s=o.find(r=>r.id===a.id);if(!s)t.push(a);else{const r=s.lastModified?new Date(s.lastModified).getTime():0;if((a.lastModified?new Date(a.lastModified).getTime():0)>r){const n=t.findIndex(l=>l.id===a.id);n!==-1&&(t[n]=a)}}}return t},startPeriodicSync(){this.periodicSyncInterval&&clearInterval(this.periodicSyncInterval),this.periodicSyncInterval=setInterval(async()=>{this.state.isOnline&&this.state.isSupabaseEnabled&&(console.log("🔄 기본 데이터 주기적 동기화 시작..."),await this.syncBasicData(this.services.supabaseStorage))},5*60*1e3)},cleanupSyncResources(){this.periodicSyncInterval&&(clearInterval(this.periodicSyncInterval),this.periodicSyncInterval=null),this.realtimeSubscriptions&&this.realtimeSubscriptions.length&&this.cleanupRealtimeSync(),this.state.autoSaveTimer&&(clearTimeout(this.state.autoSaveTimer),this.state.autoSaveTimer=null)},stopPeriodicSync(){this.periodicSyncInterval&&(clearInterval(this.periodicSyncInterval),this.periodicSyncInterval=null)}};window.App=g;document.addEventListener("DOMContentLoaded",async()=>{await g.init(),g.render()});export{g as A,Ie as C,Ne as M,Re as S,oa as _,Te as a,_e as b,Ee as c,Ue as d,H as e,ae as f,M as g,C as h,sa as i,fa as j,R as s,he as v};
