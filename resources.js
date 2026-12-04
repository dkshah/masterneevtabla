(() => {
    const STORAGE_KEY = 'masterneev_resources_unlocked';
    const CHANNEL_SUB_URL = 'https://www.youtube.com/channel/UCnfSjNZZwVl4gs_ZVn9i1ug?sub_confirmation=1';

    const SHEETS = {
        bols: {
            title: 'Complete Beginner Tabla Bols Chart',
            subtitle: 'Master Neev Tabla — Official Printable Reference Sheet',
            sections: [
                {
                    heading: 'Dayan (Right Drum) Strokes',
                    rows: [
                        ['Na / Ta', 'Index finger strikes the Chanti (outer rim) with ring finger resting on the Syahi edge.'],
                        ['Tin', 'Index finger strikes the Maidan (middle white skin) for a soft, resonant tone.'],
                        ['Te / Re / Ti', 'Middle and index fingers strike the center of the Syahi (closed, non-resonant sound).']
                    ]
                },
                {
                    heading: 'Bayan (Left Bass Drum) Strokes',
                    rows: [
                        ['Ge / Ghe', 'Open resonant bass stroke using index or middle finger with wrist resting below the Syahi.'],
                        ['Ke / Ka / Kat', 'Flat palm slap covering the Bayan head for a crisp, closed percussive sound.']
                    ]
                },
                {
                    heading: 'Combined Two-Hand Bols',
                    rows: [
                        ['Dha', 'Ge (Bayan) + Na (Dayan) played simultaneously.'],
                        ['Dhin', 'Ge (Bayan) + Tin (Dayan) played simultaneously.'],
                        ['Tirakita', '4-stroke rapid roll: Ti (Dayan) - Ra (Dayan) - Ki (Bayan) - Ta (Dayan).']
                    ]
                }
            ]
        },
        keherwa_dadra: {
            title: 'Keherwa & Dadra Prakar Practice Sheet',
            subtitle: 'Master Neev Tabla — Single, Double & Bhajan Variations',
            sections: [
                {
                    heading: 'Keherwa Taal (8 Beats | Vibhag: 4 - 4)',
                    rows: [
                        ['Basic Theka', '1:Dha  2:Ge  3:Na  4:Ti  |  5:Na(0)  6:Ka  7:Dhi  8:Na'],
                        ['Bhajan Prakar', 'Dha Ti Na Ka | Dhi Na Dha Ge'],
                        ['Double (Dugun)', 'DhaGe NaTi NaKa DhiNa | DhaGe NaTi NaKa DhiNa']
                    ]
                },
                {
                    heading: 'Dadra Taal (6 Beats | Vibhag: 3 - 3)',
                    rows: [
                        ['Basic Theka', '1:Dha(X)  2:Dhi  3:Na  |  4:Dha(0)  5:Tu  6:Na'],
                        ['Ghazal Prakar', 'Dha Dhin Dha | Dha Tin Ta'],
                        ['Double (Dugun)', 'DhaDhi NaDha TuNa | DhaDhi NaDha TuNa']
                    ]
                }
            ]
        },
        teentaal: {
            title: 'Teentaal 16-Beat Master Sheet',
            subtitle: 'Master Neev Tabla — Theka, Starter Kayda & Simple Tihai',
            sections: [
                {
                    heading: 'Teentaal Theka (16 Beats | 4 - 4 - 4 - 4)',
                    rows: [
                        ['Vibhag 1 (Sam X)', '1: Dha   2: Dhin   3: Dhin   4: Dha'],
                        ['Vibhag 2 (Tali 2)', '5: Dha   6: Dhin   7: Dhin   8: Dha'],
                        ['Vibhag 3 (Khali 0)', '9: Dha   10: Tin   11: Tin   12: Ta'],
                        ['Vibhag 4 (Tali 3)', '13: Ta   14: Dhin   15: Dhin   16: Dha']
                    ]
                },
                {
                    heading: 'Starter Kayda & Tihai',
                    rows: [
                        ['Basic Kayda', 'Dha Dha Ti Te | Dha Dha Tu Na | Ta Ta Ti Te | Dha Dha Dhi Na'],
                        ['Simple Tihai', '(Dha Ti Dha Ge Na Dha — ) x 3  -> lands cleanly on Sam (Beat 1)!']
                    ]
                }
            ]
        },
        riyaz: {
            title: '30-Day Tabla Riyaz Practice Tracker',
            subtitle: 'Master Neev Tabla — Daily 20-Minute Routine & Tempo Log',
            sections: [
                {
                    heading: 'Daily 20-Minute Riyaz Structure',
                    rows: [
                        ['00–05 min', 'Warm-up: Slow single-stroke Dha, Na, Tin, Ge focusing on crisp tonal clarity.'],
                        ['05–12 min', 'Theka Practice: Play Keherwa, Dadra, or Teentaal steadily with a metronome (80–110 BPM).'],
                        ['12–17 min', 'Speed & Clarity: Practice Tirakita and Double (Dugun) without rushing tempo.'],
                        ['17–20 min', 'Play Along: Practice with a Master Neev Tabla Loop video on YouTube.']
                    ]
                },
                {
                    heading: 'Weekly Milestone Checklist',
                    rows: [
                        ['Week 1', 'Clean Na & Ge tone separation + steady 80 BPM Keherwa Theka.'],
                        ['Week 2', 'Smooth Dadra Single-to-Double transitions + crisp Tirakita.'],
                        ['Week 3', 'Memorize Teentaal 16 beats with Tali/Khali hand clapping (Padhant).'],
                        ['Week 4', 'Play full 5-minute unbroken cycle along with Master Neev YouTube videos!']
                    ]
                }
            ]
        }
    };

    const modal = document.getElementById('unlock-modal');
    const modalClose = document.getElementById('unlock-modal-close');
    const btnSubscribeUnlock = document.getElementById('btn-subscribe-unlock');
    const btnVerifySub = document.getElementById('btn-verify-sub');
    const verifyNote = document.getElementById('unlock-verify-note');
    const statusBadge = document.getElementById('unlock-status-badge');
    const statusText = document.getElementById('unlock-status-msg');
    const resourceBtns = document.querySelectorAll('.btn-resource-action');

    const MIN_YOUTUBE_SECONDS = 4;
    let pendingSheetId = null;
    let ytClickedAt = 0;
    let leftTabForYouTube = false;
    let verifiedReady = false;

    function resetVerifyFlow() {
        ytClickedAt = 0;
        leftTabForYouTube = false;
        verifiedReady = false;
        if (btnVerifySub) {
            btnVerifySub.disabled = true;
            btnVerifySub.style.opacity = '0.5';
            btnVerifySub.style.cursor = 'not-allowed';
            btnVerifySub.textContent = 'Step 2: Verify & Unlock Sheets';
        }
        if (verifyNote) {
            verifyNote.textContent = 'Click Step 1 to open YouTube, subscribe to Master Neev Tabla, and return to this tab to unlock.';
            verifyNote.style.color = 'var(--text-muted)';
        }
    }

    function enableStep2() {
        verifiedReady = true;
        if (btnVerifySub) {
            btnVerifySub.disabled = false;
            btnVerifySub.style.opacity = '1';
            btnVerifySub.style.cursor = 'pointer';
            btnVerifySub.textContent = '✓ Step 2: Confirm & Unlock Sheets';
        }
        if (verifyNote) {
            verifyNote.textContent = 'Welcome back! Click Step 2 to unlock all 4 printable practice sheets.';
            verifyNote.style.color = 'var(--accent-light)';
        }
    }

    function checkReturnFromYouTube() {
        if (!ytClickedAt || verifiedReady) return;
        const elapsedSec = (Date.now() - ytClickedAt) / 1000;
        if (leftTabForYouTube && elapsedSec >= MIN_YOUTUBE_SECONDS) {
            enableStep2();
        } else if (leftTabForYouTube) {
            if (verifyNote) {
                verifyNote.textContent = 'Please make sure you clicked Subscribe on YouTube before returning, then try Step 1 again.';
                verifyNote.style.color = 'var(--yt-red)';
            }
        }
    }

    document.addEventListener('visibilitychange', () => {
        if (!ytClickedAt) return;
        if (document.hidden) {
            leftTabForYouTube = true;
        } else {
            checkReturnFromYouTube();
        }
    });

    window.addEventListener('blur', () => {
        if (ytClickedAt) leftTabForYouTube = true;
    });

    window.addEventListener('focus', () => {
        checkReturnFromYouTube();
    });

    function isUnlocked() {
        return localStorage.getItem(STORAGE_KEY) === 'true';
    }

    function updateUI() {
        const unlocked = isUnlocked();

        if (statusBadge) {
            statusBadge.textContent = unlocked ? '✓ Unlocked for Subscribers' : '🔒 Subscribe to Unlock';
            statusBadge.classList.toggle('unlocked', unlocked);
        }
        if (statusText) {
            statusText.innerHTML = unlocked
                ? '<strong>All 4 Printable Practice Sheets are unlocked!</strong> Click any sheet below to print or save as PDF.'
                : '<strong>Free for YouTube Subscribers:</strong> Subscribe to Master Neev Tabla to unlock and print all 4 PDF practice sheets.';
        }

        resourceBtns.forEach(btn => {
            btn.textContent = unlocked ? 'Print / Save PDF' : 'Unlock Free Sheet';
        });
    }

    function openPrintableSheet(sheetId) {
        const sheet = SHEETS[sheetId];
        if (!sheet) return;

        const sectionsHtml = sheet.sections.map(sec => `
            <div class="sec">
                <h2>${sec.heading}</h2>
                <table>
                    <tbody>
                        ${sec.rows.map(([col1, col2]) => `
                            <tr>
                                <td class="col-key">${col1}</td>
                                <td>${col2}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `).join('');

        const win = window.open('', '_blank', 'width=860,height=900');
        if (!win) {
            alert('Please allow pop-ups to open your printable practice sheet.');
            return;
        }

        win.document.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>${sheet.title} | Master Neev Tabla</title>
                <style>
                    body { font-family: Georgia, serif; color: #1f2d24; background: #faf7f0; margin: 0; padding: 36px; }
                    .sheet { max-width: 780px; margin: 0 auto; background: #fff; border: 1px solid #d5ddd7; border-radius: 14px; padding: 36px; }
                    .brand { font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #557a60; font-family: sans-serif; font-weight: 700; }
                    h1 { margin: 8px 0 4px; font-size: 28px; color: #1f2d24; }
                    .sub { color: #55665a; font-family: sans-serif; font-size: 14px; margin-bottom: 24px; }
                    .sec { margin-bottom: 24px; }
                    h2 { font-size: 17px; color: #3d5c47; border-bottom: 2px solid #e6ece7; padding-bottom: 6px; margin-bottom: 12px; }
                    table { width: 100%; border-collapse: collapse; font-family: sans-serif; font-size: 14px; }
                    td { padding: 10px 12px; border-bottom: 1px solid #eceae2; vertical-align: top; line-height: 1.5; }
                    .col-key { width: 180px; font-weight: 700; color: #1f2d24; background: #f5f3ec; }
                    .print-bar { text-align: right; margin-bottom: 18px; font-family: sans-serif; }
                    .print-btn { background: #557a60; color: #fff; border: none; padding: 10px 20px; border-radius: 999px; font-weight: 600; cursor: pointer; }
                    .foot { margin-top: 28px; padding-top: 14px; border-top: 1px solid #eceae2; font-family: sans-serif; font-size: 12px; color: #6c7c71; display: flex; justify-content: space-between; }
                    @media print {
                        body { background: #fff; padding: 0; }
                        .sheet { border: none; padding: 0; }
                        .print-bar { display: none; }
                    }
                </style>
            </head>
            <body>
                <div class="print-bar">
                    <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
                </div>
                <div class="sheet">
                    <div class="brand">Master Neev Tabla • Official Practice Sheet</div>
                    <h1>${sheet.title}</h1>
                    <div class="sub">${sheet.subtitle}</div>
                    ${sectionsHtml}
                    <div class="foot">
                        <span>YouTube: youtube.com/@MasterNeevTabla</span>
                        <span>masterneevtabla.live</span>
                    </div>
                </div>
            </body>
            </html>
        `);
        win.document.close();
    }

    function openUnlockModal(sheetId) {
        pendingSheetId = sheetId;
        resetVerifyFlow();
        if (modal) modal.classList.add('active');
    }

    function closeUnlockModal() {
        if (modal) modal.classList.remove('active');
    }

    resourceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const sheetId = btn.dataset.sheet;
            if (isUnlocked()) {
                openPrintableSheet(sheetId);
            } else {
                openUnlockModal(sheetId);
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeUnlockModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeUnlockModal();
        });
    }

    if (btnSubscribeUnlock) {
        btnSubscribeUnlock.addEventListener('click', () => {
            ytClickedAt = Date.now();
            leftTabForYouTube = false;
            verifiedReady = false;
            window.open(CHANNEL_SUB_URL, '_blank', 'noopener,noreferrer');
            if (verifyNote) {
                verifyNote.textContent = 'Waiting for you to subscribe on YouTube and return to this tab...';
                verifyNote.style.color = 'var(--text-secondary)';
            }
        });
    }

    if (btnVerifySub) {
        btnVerifySub.addEventListener('click', () => {
            if (!verifiedReady) return;
            localStorage.setItem(STORAGE_KEY, 'true');
            updateUI();
            closeUnlockModal();
            if (pendingSheetId) {
                openPrintableSheet(pendingSheetId);
                pendingSheetId = null;
            }
        });
    }

    updateUI();
})();
