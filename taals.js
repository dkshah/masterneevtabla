(() => {
    const TAALS = {
        teentaal: {
            name: 'Teentaal (Tintal)',
            matras: 16,
            vibhag: '4 - 4 - 4 - 4',
            tali: '1, 5, 13',
            khali: '9',
            colsClass: '',
            description: 'The most foundational 16-beat rhythmic cycle in Hindustani classical music, used for solos, Khayal, and instrumental accompaniment.',
            variations: 'Practice Single (Thah) at 80–100 BPM first, then Double (Dugun) by fitting two Bols per beat. Try accenting Beat 1 (Sam) and keeping Beat 9 (Khali) light without the Bayan.',
            videoUrl: 'https://www.youtube.com/watch?v=hDzKBE9dWsA',
            videoLabel: 'Watch Teentaal & Basic Taals Lesson',
            beats: [
                { bol: 'Dha', type: 'sam', label: 'Sam (X)' },
                { bol: 'Dhin', type: '' },
                { bol: 'Dhin', type: '' },
                { bol: 'Dha', type: '' },
                { bol: 'Dha', type: 'tali', label: 'Tali (2)' },
                { bol: 'Dhin', type: '' },
                { bol: 'Dhin', type: '' },
                { bol: 'Dha', type: '' },
                { bol: 'Dha', type: 'khali', label: 'Khali (0)' },
                { bol: 'Tin', type: '' },
                { bol: 'Tin', type: '' },
                { bol: 'Ta', type: '' },
                { bol: 'Ta', type: 'tali', label: 'Tali (3)' },
                { bol: 'Dhin', type: '' },
                { bol: 'Dhin', type: '' },
                { bol: 'Dha', type: '' }
            ]
        },
        keherwa: {
            name: 'Keherwa Taal',
            matras: 8,
            vibhag: '4 - 4',
            tali: '1',
            khali: '5',
            colsClass: '',
            description: 'An energetic 8-beat cycle heard across Bhajans, Qawwalis, folk music, and popular Indian songs.',
            variations: 'Popular Bhajan Prakar: Dha Ge Na Ti | Na Ka Dhi Na. Once steady at 110 BPM, practice smooth transitions from Single to Double speed.',
            videoUrl: 'https://www.youtube.com/watch?v=s5hO-cGsaAY',
            videoLabel: 'Watch Keherwa Single, Double & Prakar',
            beats: [
                { bol: 'Dha', type: 'sam', label: 'Sam (X)' },
                { bol: 'Ge', type: '' },
                { bol: 'Na', type: '' },
                { bol: 'Ti', type: '' },
                { bol: 'Na', type: 'khali', label: 'Khali (0)' },
                { bol: 'Ka', type: '' },
                { bol: 'Dhi', type: '' },
                { bol: 'Na', type: '' }
            ]
        },
        dadra: {
            name: 'Dadra Taal',
            matras: 6,
            vibhag: '3 - 3',
            tali: '1',
            khali: '4',
            colsClass: 'cols-3',
            description: 'A graceful, lilting 6-beat cycle widely played in Ghazals, Thumris, Bhajans, and light classical melodies.',
            variations: 'Classic Dadra groove feels like a flowing 3/4 waltz. Practice both the standard Theka (Dha Dhi Na | Dha Tu Na) and faster Prakar fills.',
            videoUrl: 'https://www.youtube.com/watch?v=YgO2LwVsn60',
            videoLabel: 'Watch Taal Dadra Explained',
            beats: [
                { bol: 'Dha', type: 'sam', label: 'Sam (X)' },
                { bol: 'Dhi', type: '' },
                { bol: 'Na', type: '' },
                { bol: 'Dha', type: 'khali', label: 'Khali (0)' },
                { bol: 'Tu', type: '' },
                { bol: 'Na', type: '' }
            ]
        },
        rupak: {
            name: 'Rupak Taal',
            matras: 7,
            vibhag: '3 - 2 - 2',
            tali: '4, 6',
            khali: '1 (Sam)',
            colsClass: 'cols-7',
            description: 'A distinctive 7-beat cycle unique in Indian classical music because its first beat (Sam) begins on a Khali (empty/light stroke).',
            variations: 'Count in a smooth 3 + 2 + 2 pulse: Tin Tin Na | Dhi Na | Dhi Na. Keep Beat 1 crisp and resonant on the Dayan without bass.',
            videoUrl: 'https://www.youtube.com/channel/UCnfSjNZZwVl4gs_ZVn9i1ug',
            videoLabel: 'Explore Taals on YouTube Channel',
            beats: [
                { bol: 'Tin', type: 'khali', label: 'Sam/0' },
                { bol: 'Tin', type: '' },
                { bol: 'Na', type: '' },
                { bol: 'Dhi', type: 'tali', label: 'Tali (2)' },
                { bol: 'Na', type: '' },
                { bol: 'Dhi', type: 'tali', label: 'Tali (3)' },
                { bol: 'Na', type: '' }
            ]
        },
        jhaptaal: {
            name: 'Jhaptaal',
            matras: 10,
            vibhag: '2 - 3 - 2 - 3',
            tali: '1, 3, 8',
            khali: '6',
            colsClass: 'cols-5',
            description: 'A stately 10-beat asymmetric cycle (2+3+2+3) treasured for classical Khayal compositions and rhythmic improvisations.',
            variations: 'Internalize the swaying 2-3-2-3 cadence by reciting the Bols aloud (Padhant) before playing on the Tabla.',
            videoUrl: 'https://www.youtube.com/channel/UCnfSjNZZwVl4gs_ZVn9i1ug',
            videoLabel: 'Explore More Taals on YouTube',
            beats: [
                { bol: 'Dhi', type: 'sam', label: 'Sam (X)' },
                { bol: 'Na', type: '' },
                { bol: 'Dhi', type: 'tali', label: 'Tali (2)' },
                { bol: 'Dhi', type: '' },
                { bol: 'Na', type: '' },
                { bol: 'Ti', type: 'khali', label: 'Khali (0)' },
                { bol: 'Na', type: '' },
                { bol: 'Dhi', type: 'tali', label: 'Tali (3)' },
                { bol: 'Dhi', type: '' },
                { bol: 'Na', type: '' }
            ]
        }
    };

    let activeTaalKey = 'teentaal';
    let isPlaying = false;
    let currentBeat = 0;
    let timerId = null;
    let bpm = 100;
    let audioCtx = null;

    const stageEl = document.getElementById('taal-stage');
    const tabBtns = document.querySelectorAll('.taal-tab-btn');

    function playBeatSound(type) {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        if (type === 'sam') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(160, now);
            osc.frequency.exponentialRampToValueAtTime(65, now + 0.14);
            gain.gain.setValueAtTime(0.45, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        } else if (type === 'tali') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.exponentialRampToValueAtTime(110, now + 0.11);
            gain.gain.setValueAtTime(0.32, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        } else if (type === 'khali') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(340, now + 0.08);
            gain.gain.setValueAtTime(0.22, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        } else {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(360, now);
            osc.frequency.exponentialRampToValueAtTime(220, now + 0.07);
            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        }

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
    }

    function stopMetronome() {
        isPlaying = false;
        if (timerId) {
            clearInterval(timerId);
            timerId = null;
        }
        document.querySelectorAll('.matra-cell.active-beat').forEach(c => c.classList.remove('active-beat'));
        const playBtn = document.getElementById('btn-play-taal');
        if (playBtn) {
            playBtn.classList.remove('playing');
            playBtn.innerHTML = '&#9654; Play Taal Beat';
        }
    }

    function tickBeat() {
        const taal = TAALS[activeTaalKey];
        const cells = stageEl.querySelectorAll('.matra-cell');
        cells.forEach(c => c.classList.remove('active-beat'));

        const beat = taal.beats[currentBeat];
        const activeCell = cells[currentBeat];
        if (activeCell) activeCell.classList.add('active-beat');
        playBeatSound(beat.type);

        currentBeat = (currentBeat + 1) % taal.beats.length;
    }

    function startMetronome() {
        stopMetronome();
        isPlaying = true;
        currentBeat = 0;

        const playBtn = document.getElementById('btn-play-taal');
        if (playBtn) {
            playBtn.classList.add('playing');
            playBtn.innerHTML = '&#9632; Stop Beat';
        }

        tickBeat();
        const intervalMs = Math.round((60 / bpm) * 1000);
        timerId = setInterval(tickBeat, intervalMs);
    }

    function renderTaal(key) {
        stopMetronome();
        activeTaalKey = key;
        const taal = TAALS[key];
        if (!stageEl || !taal) return;

        const beatsHtml = taal.beats.map((b, idx) => {
            const typeClass = b.type ? `is-${b.type}` : '';
            const markerClass = b.type ? `marker-${b.type}` : '';
            const markerHtml = b.label ? `<span class="matra-marker ${markerClass}">${b.label}</span>` : '';
            return `
                <div class="matra-cell ${typeClass}">
                    <div class="matra-top">
                        <span class="matra-num">${idx + 1}</span>
                        ${markerHtml}
                    </div>
                    <div class="matra-bol">${b.bol}</div>
                </div>
            `;
        }).join('');

        stageEl.innerHTML = `
            <div class="taal-stage-header">
                <div>
                    <h3>${taal.name}</h3>
                    <p>${taal.description}</p>
                    <div class="taal-meta-pills">
                        <span class="taal-pill">Matras: <strong>${taal.matras}</strong></span>
                        <span class="taal-pill">Vibhag: <strong>${taal.vibhag}</strong></span>
                        <span class="taal-pill">Tali: <strong>${taal.tali}</strong></span>
                        <span class="taal-pill">Khali: <strong>${taal.khali}</strong></span>
                    </div>
                </div>
            </div>

            <div class="taal-player-bar">
                <button id="btn-play-taal" class="btn-play-taal">&#9654; Play Taal Beat</button>
                <div class="bpm-control">
                    <label for="bpm-slider">Tempo:</label>
                    <input type="range" id="bpm-slider" min="60" max="180" value="${bpm}">
                    <span class="bpm-value" id="bpm-value">${bpm} BPM</span>
                </div>
                <div class="taal-legend">
                    <span><i class="legend-dot legend-sam"></i>Sam</span>
                    <span><i class="legend-dot legend-tali"></i>Tali</span>
                    <span><i class="legend-dot legend-khali"></i>Khali</span>
                </div>
            </div>

            <div class="matra-grid ${taal.colsClass}">
                ${beatsHtml}
            </div>

            <div class="taal-extras">
                <div class="taal-variations">
                    <h4>Practice Tip &amp; Prakar</h4>
                    <p>${taal.variations}</p>
                </div>
                <div class="taal-lesson-box">
                    <span>Learn with Master Neev</span>
                    <a href="${taal.videoUrl}" target="_blank" rel="noopener noreferrer" class="btn-cta" style="padding: 0.75rem 1.4rem; font-size: 0.9rem;">
                        ${taal.videoLabel}
                    </a>
                </div>
            </div>
        `;

        const playBtn = document.getElementById('btn-play-taal');
        const bpmSlider = document.getElementById('bpm-slider');
        const bpmValue = document.getElementById('bpm-value');

        if (playBtn) {
            playBtn.addEventListener('click', () => {
                if (isPlaying) stopMetronome();
                else startMetronome();
            });
        }

        if (bpmSlider) {
            bpmSlider.addEventListener('input', (e) => {
                bpm = parseInt(e.target.value, 10);
                if (bpmValue) bpmValue.textContent = `${bpm} BPM`;
                if (isPlaying) {
                    clearInterval(timerId);
                    timerId = setInterval(tickBeat, Math.round((60 / bpm) * 1000));
                }
            });
        }
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTaal(btn.dataset.taal);
        });
    });

    if (stageEl) {
        renderTaal(activeTaalKey);
    }
})();
