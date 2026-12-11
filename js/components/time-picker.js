// 시간 선택 다이얼 컴포넌트
export class TimePicker {
    static #activePicker = null;
    static #activeInput = null;
    static #activeCallback = null;
    static #defaultQuickTimes = ['00:00', '06:00', '12:00', '18:00', '07:30', '08:00', '17:00', '24:00'];

    // 시간 선택 모달 표시
    static show(inputElement, callback, options = {}) {
        // 기존 모달이 있으면 닫기
        TimePicker.close();

        TimePicker.#activeInput = inputElement;
        TimePicker.#activeCallback = callback;
        const savedQuickTimes = options.loadQuickTimes ? options.loadQuickTimes() : null;
        let quickTimes = Array.isArray(savedQuickTimes) &&
            savedQuickTimes.length === TimePicker.#defaultQuickTimes.length &&
            savedQuickTimes.every(time => TimePicker.#isValidQuickTime(time))
            ? savedQuickTimes
            : [...TimePicker.#defaultQuickTimes];

        // 현재 값 파싱
        const currentValue = inputElement.value || '00:00';
        const [hours, minutes] = currentValue.split(':').map(Number);
        const currentHour = isNaN(hours) ? 0 : hours;
        const currentMinute = isNaN(minutes) ? 0 : minutes;

        // 모달 생성
        const modal = document.createElement('div');
        modal.className = 'time-picker-modal fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        modal.innerHTML = `
            <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-sm w-full">
                <h3 class="text-lg font-bold mb-4 text-gray-900 dark:text-white text-center">시간 선택</h3>
                
                <div class="flex items-center justify-center gap-4 mb-6">
                    <!-- 시간 선택 -->
                    <div class="flex flex-col items-center">
                        <label class="text-sm text-gray-600 dark:text-gray-400 mb-2">시간</label>
                        <div class="flex items-center gap-2">
                            <button class="time-hour-up bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 w-10 h-10 rounded-lg text-xl font-bold text-gray-700 dark:text-gray-300">▲</button>
                            <input type="number" 
                                   class="time-hour-input w-16 h-12 text-center text-2xl font-bold border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none" 
                                   value="${currentHour}" 
                                   min="0" 
                                   max="24"
                                   readonly>
                            <button class="time-hour-down bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 w-10 h-10 rounded-lg text-xl font-bold text-gray-700 dark:text-gray-300">▼</button>
                        </div>
                    </div>
                    
                    <span class="text-3xl font-bold text-gray-500 dark:text-gray-400">:</span>
                    
                    <!-- 분 선택 -->
                    <div class="flex flex-col items-center">
                        <label class="text-sm text-gray-600 dark:text-gray-400 mb-2">분</label>
                        <div class="flex items-center gap-2">
                            <button class="time-minute-up bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 w-10 h-10 rounded-lg text-xl font-bold text-gray-700 dark:text-gray-300">▲</button>
                            <input type="number" 
                                   class="time-minute-input w-16 h-12 text-center text-2xl font-bold border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none" 
                                   value="${currentMinute}" 
                                   min="0" 
                                   max="59"
                                   readonly>
                            <button class="time-minute-down bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 w-10 h-10 rounded-lg text-xl font-bold text-gray-700 dark:text-gray-300">▼</button>
                        </div>
                    </div>
                </div>
                
                <!-- 빠른 선택 버튼 -->
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-700 dark:text-gray-300">빠른 선택</span>
                    <button class="quick-time-edit-toggle text-sm text-indigo-600 dark:text-indigo-400 hover:underline">시간 수정</button>
                </div>
                <div class="quick-time-buttons grid grid-cols-4 gap-2 mb-3"></div>
                <div class="quick-time-editor hidden mb-6">
                    <p class="text-xs text-gray-500 dark:text-gray-400 mb-2">숫자 4자리로 입력하면 콜론이 자동으로 추가됩니다. 예: 0900 → 09:00 (24:00 입력 가능)</p>
                    <div class="grid grid-cols-2 gap-2 mb-3">
                        ${TimePicker.#renderQuickTimeInputs(quickTimes)}
                    </div>
                    <p class="quick-time-error hidden text-sm text-red-600 dark:text-red-400 mb-2" role="alert"></p>
                    <div class="flex justify-end gap-2">
                        <button class="quick-time-cancel-edit bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-3 py-2 rounded hover:bg-gray-300 dark:hover:bg-gray-500">취소</button>
                        <button class="quick-time-save bg-indigo-600 text-white px-3 py-2 rounded hover:bg-indigo-700">저장</button>
                    </div>
                </div>
                
                <div class="flex justify-end gap-3">
                    <button class="time-picker-cancel bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded hover:bg-gray-300 dark:hover:bg-gray-500">취소</button>
                    <button class="time-picker-confirm bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">확인</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        TimePicker.#activePicker = modal;

        // 이벤트 리스너 등록
        const hourInput = modal.querySelector('.time-hour-input');
        const minuteInput = modal.querySelector('.time-minute-input');
        const hourUp = modal.querySelector('.time-hour-up');
        const hourDown = modal.querySelector('.time-hour-down');
        const minuteUp = modal.querySelector('.time-minute-up');
        const minuteDown = modal.querySelector('.time-minute-down');
        const cancelBtn = modal.querySelector('.time-picker-cancel');
        const confirmBtn = modal.querySelector('.time-picker-confirm');
        const quickTimeButtons = modal.querySelector('.quick-time-buttons');
        const quickTimeEditor = modal.querySelector('.quick-time-editor');
        const quickTimeEditToggle = modal.querySelector('.quick-time-edit-toggle');
        const quickTimeError = modal.querySelector('.quick-time-error');

        quickTimeButtons.innerHTML = TimePicker.#renderQuickTimeButtons(quickTimes);

        quickTimeEditor.addEventListener('input', (event) => {
            const input = event.target;
            if (!(input instanceof HTMLInputElement) || !input.matches('[data-quick-time-index]')) return;

            const originalValue = input.value;
            const cursorPosition = input.selectionStart ?? originalValue.length;
            const originalPrefix = originalValue.slice(0, cursorPosition);
            const digitsBeforeCursor = originalPrefix.replace(/\D/g, '').length;
            const digits = originalValue.replace(/\D/g, '').slice(0, 4);
            const formattedValue = digits.length > 2
                ? `${digits.slice(0, 2)}:${digits.slice(2)}`
                : digits;

            input.value = formattedValue;
            const formattedCursor = Math.min(
                formattedValue.length,
                digitsBeforeCursor + (digitsBeforeCursor > 2 || originalPrefix.includes(':') ? 1 : 0)
            );
            input.setSelectionRange(formattedCursor, formattedCursor);
        });

        // 시간 증가/감소
        hourUp.addEventListener('click', () => {
            let value = parseInt(hourInput.value) || 0;
            value = value >= 24 ? 0 : value + 1;
            hourInput.value = value;
        });

        hourDown.addEventListener('click', () => {
            let value = parseInt(hourInput.value) || 0;
            value = value <= 0 ? 24 : value - 1;
            hourInput.value = value;
        });

        // 분 증가/감소
        minuteUp.addEventListener('click', () => {
            let value = parseInt(minuteInput.value) || 0;
            value = value >= 59 ? 0 : value + 5;
            minuteInput.value = value;
        });

        minuteDown.addEventListener('click', () => {
            let value = parseInt(minuteInput.value) || 0;
            value = value <= 0 ? 55 : value - 5;
            minuteInput.value = value;
        });

        modal.addEventListener('click', (event) => {
            const button = event.target.closest('button');
            if (!button) return;

            if (button.classList.contains('quick-time-btn')) {
                const time = button.dataset.time;
                const [h, m] = time.split(':').map(Number);
                hourInput.value = h;
                minuteInput.value = m;
                return;
            }

            if (button === quickTimeEditToggle) {
                const isOpening = quickTimeEditor.classList.contains('hidden');
                quickTimeEditor.classList.toggle('hidden');
                quickTimeEditToggle.textContent = isOpening ? '편집 닫기' : '시간 수정';
                if (!isOpening) {
                    quickTimeEditor.querySelectorAll('[data-quick-time-index]').forEach((input, index) => {
                        input.value = quickTimes[index];
                    });
                    quickTimeError.classList.add('hidden');
                }
                return;
            }

            if (button.classList.contains('quick-time-cancel-edit')) {
                quickTimeEditor.querySelectorAll('[data-quick-time-index]').forEach((input, index) => {
                    input.value = quickTimes[index];
                });
                quickTimeError.classList.add('hidden');
                quickTimeEditor.classList.add('hidden');
                quickTimeEditToggle.textContent = '시간 수정';
                return;
            }

            if (button.classList.contains('quick-time-save')) {
                const updatedTimes = [...quickTimeEditor.querySelectorAll('[data-quick-time-index]')]
                    .map(input => input.value.trim());
                if (updatedTimes.length !== TimePicker.#defaultQuickTimes.length ||
                    !updatedTimes.every(time => TimePicker.#isValidQuickTime(time))) {
                    quickTimeError.textContent = '각 항목에 HHMM 또는 HH:MM 형식으로 입력하세요. (예: 0900 → 09:00, 24:00 가능)';
                    quickTimeError.classList.remove('hidden');
                    return;
                }

                try {
                    if (options.saveQuickTimes) options.saveQuickTimes(updatedTimes);
                } catch (error) {
                    console.error('빠른 선택 시간 저장 실패:', error);
                    quickTimeError.textContent = '시간 설정을 저장하지 못했습니다. 다시 시도해 주세요.';
                    quickTimeError.classList.remove('hidden');
                    if (options.onSaveError) options.onSaveError(error);
                    return;
                }

                quickTimes = updatedTimes;
                quickTimeButtons.innerHTML = TimePicker.#renderQuickTimeButtons(quickTimes);
                quickTimeEditor.classList.add('hidden');
                quickTimeEditToggle.textContent = '시간 수정';
                quickTimeError.classList.add('hidden');
            }
        });

        // 취소
        cancelBtn.addEventListener('click', () => TimePicker.close());

        // 확인
        confirmBtn.addEventListener('click', () => {
            const hours = parseInt(hourInput.value) || 0;
            const minutes = parseInt(minuteInput.value) || 0;
            const formattedTime = TimePicker.formatTime(hours, minutes);
            
            if (TimePicker.#activeCallback) {
                TimePicker.#activeCallback(formattedTime);
            }
            TimePicker.close();
        });

        // 모달 외부 클릭 시 닫기
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                TimePicker.close();
            }
        });

        // ESC 키로 닫기
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                TimePicker.close();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }

    // 시간 포맷팅 (24:00 형식 지원)
    static formatTime(hours, minutes) {
        const h = Math.min(Math.max(hours, 0), 24);
        const m = Math.min(Math.max(minutes, 0), 59);
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    }

    static #isValidQuickTime(time) {
        if (typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
            return time === '24:00';
        }
        return true;
    }

    static #renderQuickTimeButtons(times) {
        return times.map(time => `
            <button class="quick-time-btn bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-sm py-2 rounded text-gray-700 dark:text-gray-300" data-time="${time}">${time}</button>
        `).join('');
    }

    static #renderQuickTimeInputs(times) {
        return times.map((time, index) => `
            <label class="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span>${index + 1}.</span>
                <input type="text" inputmode="numeric" maxlength="5" placeholder="HH:MM"
                       data-quick-time-index="${index}" value="${time}"
                       class="w-full p-2 text-center border rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
            </label>
        `).join('');
    }

    // 모달 닫기
    static close() {
        if (TimePicker.#activePicker) {
            TimePicker.#activePicker.remove();
            TimePicker.#activePicker = null;
        }
        TimePicker.#activeInput = null;
        TimePicker.#activeCallback = null;
    }
}
