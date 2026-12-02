const PAINT_COLORS = [
  { name: 'Xanh Euro', hex: '#1d4ed8' },
  { name: 'Đỏ Scania', hex: '#dc2626' },
  { name: 'Vàng Hổ Phách', hex: '#d97706' },
  { name: 'Xanh Lá Rừng', hex: '#15803d' },
  { name: 'Trắng Ngọc Trai', hex: '#f1f5f9' },
  { name: 'Đen Bóng Đêm', hex: '#1e293b' },
  { name: 'Tím Royal', hex: '#7c3aed' }
];

export class ModalManager {
  constructor(inputManager) {
    this.input = inputManager;
    this.backdrop = document.getElementById('modal-backdrop');
    this.title = document.getElementById('modal-title');
    this.body = document.getElementById('modal-body');
    this.closeBtn = document.getElementById('modal-close-btn');

    this.closeBtn.addEventListener('click', () => this.close());
    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) this.close();
    });
  }

  isOpen() {
    return !this.backdrop.classList.contains('hidden');
  }

  open(titleText, renderFn) {
    this.title.textContent = titleText;
    this.body.innerHTML = '';
    renderFn(this.body);
    this.backdrop.classList.remove('hidden');
    this.input.isModalOpen = true;
  }

  close() {
    this.backdrop.classList.add('hidden');
    this.input.isModalOpen = false;
  }

  openJobMarket(jobManager, onAccept, onCancel) {
    this.open('📋 Sàn Nhận Đơn Hàng (Job Market)', (container) => {
      if (jobManager.activeJob) {
        const cur = jobManager.activeJob;
        const banner = document.createElement('div');
        banner.className = 'job-card';
        banner.style.borderColor = '#f59e0b';
        banner.innerHTML = `
          <div>
            <div class="job-title">Đang thực hiện: ${cur.name} <span class="job-tag tag-${cur.category}">${cur.tag}</span></div>
            <div class="job-meta">
              Tuyến: <strong>${cur.fromDepot.name}</strong> → <strong>${cur.toDepot.name}</strong><br/>
              Trọng lượng: ${(cur.massKg / 1000).toFixed(1)} tấn · Tiền công dự kiến: $${cur.basePay.toLocaleString()}
            </div>
          </div>
          <div>
            <button class="btn-action gray" id="btn-cancel-job">Hủy chuyến</button>
          </div>
        `;
        container.appendChild(banner);
        banner.querySelector('#btn-cancel-job').onclick = () => {
          onCancel();
          this.close();
        };
      }

      for (const job of jobManager.availableJobs) {
        const card = document.createElement('div');
        card.className = 'job-card';
        const mins = Math.floor(job.deadlineSec / 60);
        card.innerHTML = `
          <div>
            <div class="job-title">
              ${job.name}
              <span class="job-tag tag-${job.category}">${job.tag}</span>
            </div>
            <div class="job-meta">
              📍 <strong>${job.fromDepot.shortName}</strong> → 🏁 <strong>${job.toDepot.shortName}</strong><br/>
              📏 ${job.distanceKm} km · ⚖️ ${(job.massKg / 1000).toFixed(1)} tấn · ⏱️ Hạn ${mins} phút
            </div>
          </div>
          <div class="job-reward-box">
            <div class="job-pay">$${job.basePay.toLocaleString()}</div>
            <div class="job-xp">+${job.baseXp} XP</div>
            <button class="btn-action green" ${jobManager.activeJob ? 'disabled' : ''}>Nhận đơn</button>
          </div>
        `;
        card.querySelector('button').onclick = () => {
          onAccept(job.id);
          this.close();
        };
        container.appendChild(card);
      }
    });
  }

  openDeliverySummary(report) {
    this.open('🏁 Hoàn Thành Giao Hàng!', (container) => {
      container.innerHTML = `
        <div class="summary-row"><span>Hàng hóa</span><strong>${report.jobName}</strong></div>
        <div class="summary-row"><span>Tuyến đường</span><strong>${report.route} (${report.distanceKm} km)</strong></div>
        <div class="summary-row"><span>Tiền công cơ bản</span><strong>+$${report.basePay.toLocaleString()}</strong></div>
        <div class="summary-row"><span>Thưởng tự lùi đỗ rơ-moóc</span><strong style="color:#4ade80">${report.manualParked ? `+$${report.parkingCashBonus} & +${report.parkingXpBonus} XP` : 'Bỏ qua đỗ xe ($0)'}</strong></div>
        <div class="summary-row"><span>Phạt hư hại hàng (${report.cargoDmg}%)</span><strong style="color:#f87171">-$${report.damagePenalty.toLocaleString()}</strong></div>
        ${report.latePenalty > 0 ? `<div class="summary-row"><span>Phạt trễ hạn</span><strong style="color:#f87171">-$${report.latePenalty.toLocaleString()}</strong></div>` : ''}
        <div class="summary-row total"><span>Tổng thu nhập</span><span>+$${report.totalPay.toLocaleString()} · +${report.totalXp} XP</span></div>
        ${report.leveledUp ? `<div style="padding:10px;background:rgba(56,189,248,0.18);border-radius:10px;text-align:center;font-weight:700;color:#7dd3fc;">🎉 CHÚC MỪNG LÊN CẤP ${report.newLevel}! Giá cước đơn hàng tăng +12%!</div>` : ''}
        <div style="display:flex;justify-content:flex-end;margin-top:8px;">
          <button class="btn-action green" id="btn-summary-ok">Tiếp tục lái xe</button>
        </div>
      `;
      container.querySelector('#btn-summary-ok').onclick = () => this.close();
    });
  }

  openGasStation(save, vehicle, onRefuel) {
    const specs = vehicle.getSpecs();
    const missingPct = Math.max(0, 100 - save.data.fuel);
    const missingLiters = Math.round((missingPct / 100) * specs.fuelCapacityL);
    const fullCost = Math.round(missingLiters * 1.65);

    this.open('⛽ Trạm Xăng EuroFuel', (container) => {
      container.innerHTML = `
        <div class="summary-row"><span>Dung tích bình dầu</span><strong>${specs.fuelCapacityL} Lít</strong></div>
        <div class="summary-row"><span>Nhiên liệu hiện tại</span><strong>${Math.round(save.data.fuel)}%</strong></div>
        <div class="summary-row"><span>Cần đổ thêm</span><strong>${missingLiters} Lít ($1.65/L)</strong></div>
        <div class="summary-row total"><span>Chi phí đổ đầy bình</span><span>$${fullCost.toLocaleString()}</span></div>
        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;">
          <button class="btn-action gray" id="btn-gas-close">Đóng</button>
          <button class="btn-action green" id="btn-gas-fill" ${missingLiters < 1 || save.data.money < fullCost ? 'disabled' : ''}>Đổ đầy bình ($${fullCost})</button>
        </div>
      `;
      container.querySelector('#btn-gas-close').onclick = () => this.close();
      container.querySelector('#btn-gas-fill').onclick = () => {
        onRefuel(fullCost);
        this.close();
      };
    });
  }

  openRestStop(save, onRest) {
    this.open('🛏️ Trạm Dừng Nghỉ Cao Tốc', (container) => {
      container.innerHTML = `
        <div class="summary-row"><span>Độ mệt mỏi hiện tại</span><strong>${Math.round(save.data.fatigue)}%</strong></div>
        <div class="summary-row"><span>Thời gian nghỉ ngơi</span><strong>+4 giờ (Hồi phục 100% thể lực)</strong></div>
        <div class="summary-row"><span>Phí đỗ xe & nhà nghỉ</span><strong>$80</strong></div>
        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:12px;">
          <button class="btn-action gray" id="btn-rest-close">Đóng</button>
          <button class="btn-action green" id="btn-rest-go" ${save.data.money < 80 ? 'disabled' : ''}>Ngủ nghỉ ($80)</button>
        </div>
      `;
      container.querySelector('#btn-rest-close').onclick = () => this.close();
      container.querySelector('#btn-rest-go').onclick = () => {
        onRest(80);
        this.close();
      };
    });
  }

  openGarage(save, vehicle, onActionToast) {
    const render = () => {
      this.open('🔧 Gara Sửa Chữa & Độ Xe TruckTech', (container) => {
        const d = save.data;
        const specs = vehicle.getSpecs();
        const repairCost = Math.round(d.truckDamage * 25);

        const repairCard = document.createElement('div');
        repairCard.className = 'job-card';
        repairCard.innerHTML = `
          <div>
            <div class="job-title">🛠️ Sửa chữa thân vỏ & động cơ</div>
            <div class="job-meta">Hư hại hiện tại: <strong>${Math.round(d.truckDamage)}%</strong> (Hư hại cao làm yếu động cơ)</div>
          </div>
          <button class="btn-action green" id="btn-repair" ${repairCost <= 0 || d.money < repairCost ? 'disabled' : ''}>
            ${repairCost <= 0 ? 'Xe hoàn hảo' : `Sửa toàn bộ ($${repairCost.toLocaleString()})`}
          </button>
        `;
        repairCard.querySelector('#btn-repair').onclick = () => {
          save.addMoney(-repairCost);
          d.truckDamage = 0;
          save.save();
          onActionToast('🔧 Đã sửa xe về trạng thái 100%!');
          render();
        };
        container.appendChild(repairCard);

        // Upgrades Grid
        const upgrades = [
          { key: 'engine', label: '⚡ Động cơ', max: 4, cost: d.upgrades.engine * 2200, desc: `Hiện tại: ${specs.engineHp} HP (+110 HP/cấp)` },
          { key: 'gearbox', label: '⚙️ Hộp số', max: 3, cost: d.upgrades.gearbox * 1800, desc: `Tốc độ tối đa: ${Math.round(specs.maxSpeedMs * 3.6)} km/h` },
          { key: 'fuelTank', label: '⛽ Bình dầu lớn', max: 3, cost: d.upgrades.fuelTank * 1400, desc: `Dung tích: ${specs.fuelCapacityL} Lít (+300L/cấp)` },
          { key: 'brakes', label: '🛑 Hệ thống phanh', max: 3, cost: d.upgrades.brakes * 1500, desc: `Cấp ${d.upgrades.brakes}/3 · Giảm quãng đường phanh` }
        ];

        const grid = document.createElement('div');
        grid.className = 'upgrade-grid';

        for (const u of upgrades) {
          const curLv = d.upgrades[u.key];
          const isMax = curLv >= u.max;
          const card = document.createElement('div');
          card.className = 'upgrade-card';
          card.innerHTML = `
            <div style="font-weight:700;font-size:14px;">${u.label} (Cấp ${curLv}/${u.max})</div>
            <div style="font-size:12px;color:#94a3b8;">${u.desc}</div>
            <button class="btn-action" ${isMax || d.money < u.cost ? 'disabled' : ''}>
              ${isMax ? 'Đạt tối đa' : `Nâng cấp ($${u.cost.toLocaleString()})`}
            </button>
          `;
          card.querySelector('button').onclick = () => {
            save.addMoney(-u.cost);
            d.upgrades[u.key] += 1;
            save.save();
            onActionToast(`✅ Đã nâng cấp ${u.label} lên cấp ${d.upgrades[u.key]}!`);
            render();
          };
          grid.appendChild(card);
        }
        container.appendChild(grid);

        // Paint Customization
        const paintBox = document.createElement('div');
        paintBox.className = 'upgrade-card';
        paintBox.innerHTML = `<div style="font-weight:700;font-size:14px;">🎨 Sơn Ngoại Thất Đầu Kéo (Miễn phí)</div>`;
        const swatches = document.createElement('div');
        swatches.className = 'color-swatches';
        for (const c of PAINT_COLORS) {
          const sw = document.createElement('button');
          sw.className = `swatch ${d.truckColor.toLowerCase() === c.hex.toLowerCase() ? 'active' : ''}`;
          sw.style.background = c.hex;
          sw.title = c.name;
          sw.onclick = () => {
            vehicle.setPaintColor(c.hex);
            onActionToast(`🎨 Đã đổi màu sơn: ${c.name}`);
            render();
          };
          swatches.appendChild(sw);
        }
        paintBox.appendChild(swatches);
        container.appendChild(paintBox);
      });
    };
    render();
  }

  openHelp() {
    this.open('❓ Hướng Dẫn Điều Khiển & Quy Trình Chơi', (container) => {
      container.innerHTML = `
        <div style="font-size:13px;color:#cbd5e1;line-height:1.5;margin-bottom:6px;">
          <strong>Quy trình 1 chuyến hàng:</strong> Nhấn <kbd>J</kbd> chọn đơn → Lái tới kho nhận, lùi đầu kéo vào đầu rơ-moóc và nhấn <kbd>T</kbd> để móc → Chạy theo tuyến xanh trên GPS tới điểm giao → Lùi rơ-moóc vào ô phát sáng (hoặc bấm Bỏ qua đỗ xe) và nhấn <kbd>Enter</kbd> để nhận tiền & XP!
        </div>
        <div class="keys-grid">
          <div class="key-item"><span>Ga / Phanh / Lùi</span><span><kbd>W</kbd> <kbd>S</kbd> / <kbd>↑</kbd> <kbd>↓</kbd></span></div>
          <div class="key-item"><span>Đánh lái trái / phải</span><span><kbd>A</kbd> <kbd>D</kbd> / <kbd>←</kbd> <kbd>→</kbd></span></div>
          <div class="key-item"><span>Phanh tay</span><kbd>Space</kbd></div>
          <div class="key-item"><span>Phanh động cơ</span><kbd>B</kbd></div>
          <div class="key-item"><span>Khởi động / Tắt máy</span><kbd>E</kbd></div>
          <div class="key-item"><span>Móc / Tháo rơ-moóc</span><kbd>T</kbd></div>
          <div class="key-item"><span>Tương tác (Xăng / Gara / Giao hàng)</span><kbd>Enter</kbd></div>
          <div class="key-item"><span>Bơm dầu nhanh tại trạm xăng</span><span>Giữ <kbd>F</kbd></span></div>
          <div class="key-item"><span>Gọi cứu hộ về trạm xăng</span><kbd>F7</kbd></div>
          <div class="key-item"><span>Mở Menu chính (Tiếp tục / Chơi mới)</span><kbd>ESC</kbd></div>
          <div class="key-item"><span>Mở Sàn nhận đơn (Job Market)</span><kbd>J</kbd></div>
          <div class="key-item"><span>Xi-nhan trái / phải</span><span><kbd>[</kbd> <kbd>]</kbd></span></div>
          <div class="key-item"><span>Đèn chiếu sáng (bắt buộc ban đêm)</span><kbd>L</kbd></div>
          <div class="key-item"><span>Còi hơi xe tải</span><kbd>H</kbd></div>
          <div class="key-item"><span>Cần gạt mưa</span><kbd>P</kbd></div>
          <div class="key-item"><span>Ga tự động (Cruise Control)</span><kbd>C</kbd></div>
          <div class="key-item"><span>Đổi Số Tự động / Số Sàn</span><span><kbd>M</kbd> (<kbd>Q</kbd>/<kbd>R</kbd> sang số)</span></div>
          <div class="key-item"><span>Đổi 4 góc nhìn Camera</span><span><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> <kbd>4</kbd></span></div>
          <div class="key-item"><span>Xoay Camera góc nhìn thứ 3</span><span>Kéo Chuột + Cuộn</span></div>
        </div>
      `;
    });
  }
}
