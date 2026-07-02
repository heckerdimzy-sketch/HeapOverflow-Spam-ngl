document.addEventListener('DOMContentLoaded', () => {
    const username = document.getElementById('username');
    const message = document.getElementById('message');
    const count = document.getElementById('count');
    const spamBtn = document.getElementById('spamBtn');
    const status = document.getElementById('status');

    // Ganti avatar (opsional) — pake logo dari API lo
    // Kalo mau pake foto sendiri, ganti src di HTML aja

    spamBtn.addEventListener('click', async () => {
        const user = username.value.trim();
        const msg = message.value.trim();
        const total = parseInt(count.value) || 10;

        // Validasi
        if (!user) {
            status.innerHTML = '❌ Username NGL wajib diisi, bro!';
            status.style.color = '#f87171';
            return;
        }
        if (!msg) {
            status.innerHTML = '❌ Pesan spamnya mana, coy?';
            status.style.color = '#f87171';
            return;
        }
        if (total < 1 || total > 999) {
            status.innerHTML = '⚠️ Jumlah spam antara 1-999 ya, gan.';
            status.style.color = '#fbbf24';
            return;
        }

        // Disable button
        spamBtn.disabled = true;
        spamBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> MENGIRIM...';
        status.innerHTML = `⏳ Mengirim ${total} spam ke @${user} ...`;
        status.style.color = '#60a5fa';

        let success = 0;
        let failed = 0;

        for (let i = 0; i < total; i++) {
            const url = `https://api.danzy.web.id/api/tools/ngl?text=${encodeURIComponent(msg)}&id=${encodeURIComponent(user)}`;
            try {
                const response = await fetch(url);
                const data = await response.json();

                // Lo bisa sesuaikan kondisi sukses berdasarkan response API
                if (response.ok && data?.status === true) {
                    success++;
                } else {
                    failed++;
                }
            } catch (err) {
                failed++;
                console.error('Gagal kirim:', err);
            }

            // Update status tiap 5 kiriman (biar gak overload UI)
            if (i % 5 === 0 || i === total - 1) {
                status.innerHTML = `📨 ${success} berhasil • ${failed} gagal • progres ${i+1}/${total}`;
            }
        }

        // Final status
        if (failed === 0) {
            status.innerHTML = `✅ Mantap! ${success} spam berhasil dikirim ke @${user}! 🚀`;
            status.style.color = '#4ade80';
        } else if (success === 0) {
            status.innerHTML = `❌ Gagal total, bro. Cek username atau API.`;
            status.style.color = '#f87171';
        } else {
            status.innerHTML = `⚠️ ${success} berhasil, ${failed} gagal. Coba kurangi jumlah atau ganti pesan.`;
            status.style.color = '#fbbf24';
        }

        // Reset button
        spamBtn.disabled = false;
        spamBtn.innerHTML = '<i class="fas fa-bolt"></i> SPAM SEKARANG';
    });

    // Enter key shortcut
    const inputs = [username, message, count];
    inputs.forEach(inp => {
        inp.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') spamBtn.click();
        });
    });
});