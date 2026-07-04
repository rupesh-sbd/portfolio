document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. THEME CONTROLLER (LIGHT_GRID VS CYBER_HUD)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = themeToggleBtn.querySelector('i');
  const themeText = themeToggleBtn.querySelector('.theme-text');

  const setTheme = (isDark) => {
    if (isDark) {
      document.body.classList.add('dark-theme');
      themeIcon.className = 'fa-solid fa-sun';
      themeText.textContent = 'LIGHT_GRID';
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      themeIcon.className = 'fa-solid fa-moon';
      themeText.textContent = 'CYBER_HUD';
      localStorage.setItem('theme', 'light');
    }
  };

  // Initialize theme from storage
  const savedTheme = localStorage.getItem('theme');
  setTheme(savedTheme === 'dark');

  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-theme');
    setTheme(!isDark);
  });

  // ==========================================================================
  // 2. SPA DASHBOARD ROUTING
  // ==========================================================================
  const navLinks = document.querySelectorAll('.nav-links a, .footer-nav a');
  const dashboardSections = document.querySelectorAll('.dashboard-section');

  const showSection = (targetId) => {
    const activeSection = document.getElementById(targetId);
    if (!activeSection) return;

    dashboardSections.forEach(sec => {
      sec.classList.remove('active');
    });
    activeSection.classList.add('active');

    // Update nav links styling
    navLinks.forEach(link => {
      if (link.getAttribute('href') === `#${targetId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Trigger canvas draws on active tab
    if (targetId === 'simulators') {
      const activeSimBtn = document.querySelector('.sim-tab-btn.active');
      if (activeSimBtn) {
        const activeSim = activeSimBtn.getAttribute('data-sim');
        if (activeSim === 'tunnel') drawTunnelSimulation();
        else if (activeSim === 'soil') drawSoilSimulation();
        else if (activeSim === 'drone') drawDroneSimulation();
        else if (activeSim === 'building') {
          updateBuildingTelemetry();
          drawBuildingSimulation(0);
        }
      }
    }
  };

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').slice(1);
      showSection(targetId);
      window.location.hash = targetId;
    });
  });

  // Handle CTA button internal routing
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-nav');
      showSection(targetId);
      window.location.hash = targetId;
    });
  });

  // Hash-routing on load
  if (window.location.hash) {
    const initId = window.location.hash.slice(1);
    if (document.getElementById(initId)) {
      showSection(initId);
    }
  }

  // ==========================================================================
  // 3. 3D MOUSE PARALLAX TILT EFFECT
  // ==========================================================================
  const tiltCard = document.querySelector('.tilt-card');
  if (tiltCard) {
    tiltCard.addEventListener('mousemove', (e) => {
      const cardRect = tiltCard.getBoundingClientRect();
      const cardWidth = cardRect.width;
      const cardHeight = cardRect.height;

      // Get cursor coordinates relative to card center (-0.5 to 0.5)
      const mouseX = (e.clientX - cardRect.left) / cardWidth - 0.5;
      const mouseY = (e.clientY - cardRect.top) / cardHeight - 0.5;

      // Compute tilt angles (max 12deg tilt)
      const rotateX = -mouseY * 12;
      const rotateY = mouseX * 12;

      tiltCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    tiltCard.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }

  // ==========================================================================
  // 4. TIMELINE TAB CONTROLLER
  // ==========================================================================
  const timelineTabBtns = document.querySelectorAll('.timeline-tab-btn');
  const timelineTabContents = document.querySelectorAll('.timeline-tab-content');

  timelineTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      timelineTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      timelineTabContents.forEach(content => {
        if (content.getAttribute('id') === `tab-${targetTab}`) {
          content.classList.add('active');
        } else {
          content.classList.remove('active');
        }
      });
    });
  });

  // ==========================================================================
  // 5. PROJECT DETAILS SPEC MODAL (Empty state placeholders)
  // ==========================================================================
  const modalOverlay = document.getElementById('project-modal');
  const modalCloseBtn = modalOverlay.querySelector('.btn-modal-close');
  const modalTitle = document.getElementById('modal-project-title');
  const modalContentTable = document.getElementById('modal-spec-table');
  const modalDescTitle = document.getElementById('modal-desc-title');
  const modalDescText = document.getElementById('modal-desc-text');

  const projectSpecs = {
    tunnel: {
      title: "Design & Support Optimization of Tathali-Raviopi Roadway Tunnel",
      descTitle: "Project Context & Finite Element Analysis",
      description: "Technical specifications and design details will be provided soon.",
      specs: [
        { key: "Project Phase", val: "TBD" },
        { key: "Tunnel Dimensions", val: "TBD" },
        { key: "Empirical Methods", val: "TBD" },
        { key: "Analysis Software", val: "TBD" },
        { key: "Support System", val: "TBD" },
        { key: "Key Deliverables", val: "TBD" }
      ]
    },
    soil: {
      title: "Regional Soil Variability for Mud Mortars of Bhaktapur",
      descTitle: "Investigating Regional Variability in Traditional Mortar",
      description: "Laboratory analysis details and findings will be provided soon.",
      specs: [
        { key: "Research Area", val: "TBD" },
        { key: "Target Parameter", val: "TBD" },
        { key: "Lab Tests Run", val: "TBD" },
        { key: "Software / Tools", val: "TBD" },
        { key: "Significance", val: "TBD" },
        { key: "Current Status", val: "TBD" }
      ]
    },
    road: {
      title: "Detailed Project Report (DPR) of Bramhayani-Maheswori Corridor",
      descTitle: "Detailed Project Report (DPR) & Topographic Modeling",
      description: "Corridor mapping and topographic analysis data will be provided soon.",
      specs: [
        { key: "Location", val: "TBD" },
        { key: "Project Type", val: "TBD" },
        { key: "Surveying Tech", val: "TBD" },
        { key: "Software Package", val: "TBD" },
        { key: "Outputs Generated", val: "TBD" },
        { key: "Scope", val: "TBD" }
      ]
    }
  };

  const openModal = (id) => {
    const data = projectSpecs[id];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalDescTitle.textContent = data.descTitle;
    modalDescText.textContent = data.description;

    modalContentTable.innerHTML = '';
    data.specs.forEach(spec => {
      const row = document.createElement('tr');
      row.innerHTML = `<th>${spec.key}</th><td>${spec.val}</td>`;
      modalContentTable.appendChild(row);
    });

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.btn-project-spec').forEach(btn => {
    btn.addEventListener('click', () => {
      const projId = btn.getAttribute('data-project');
      openModal(projId);
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // ==========================================================================
  // 6. CONTACT FORM SUBMISSION
  // ==========================================================================
  const contactForm = document.getElementById('portfolio-contact-form');
  const formStatusMsg = document.getElementById('form-status-msg');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !subject || !message) {
        showFormMessage("Please fill in all engineering fields before submitting.", "error");
        return;
      }

      if (!validateEmail(email)) {
        showFormMessage("Please enter a valid email address.", "error");
        return;
      }

      showFormMessage("Transmitting coordinates to Rupesh... Please wait.", "success");
      
      fetch("https://formsubmit.co/ajax/rupesh.sbd.123@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          subject: subject,
          message: message,
          _captcha: "false"
        })
      })
      .then(response => response.json())
      .then(data => {
        if (data.success === "true" || data.success === true) {
          showFormMessage("Transmission successful. Rupesh has received your query and will reply shortly.", "success");
          contactForm.reset();
        } else {
          showFormMessage(data.message || "Transmission error. Please try again or contact rupesh.sbd.123@gmail.com directly.", "error");
        }
      })
      .catch(error => {
        showFormMessage("Failed to connect to transmission gateway. Please email rupesh.sbd.123@gmail.com directly.", "error");
      });
    });
  }

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const showFormMessage = (text, type) => {
    formStatusMsg.textContent = text;
    formStatusMsg.className = 'form-message-container ' + type;
  };

  // ==========================================================================
  // 7. INTERACTIVE SIMULATORS LOGIC & RENDERING
  // ==========================================================================
  
  // Simulator Tabs switcher
  const simTabBtns = document.querySelectorAll('.sim-tab-btn');
  const simViewports = document.querySelectorAll('.sim-viewport');

  simTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSim = btn.getAttribute('data-sim');
      
      simTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      simViewports.forEach(vp => {
        if (vp.getAttribute('id') === `sim-view-${targetSim}`) {
          vp.classList.add('active');
          if (targetSim === 'tunnel') drawTunnelSimulation();
          else if (targetSim === 'soil') drawSoilSimulation();
          else if (targetSim === 'drone') drawDroneSimulation();
          else if (targetSim === 'building') {
            updateBuildingTelemetry();
            drawBuildingSimulation(0);
          }
        } else {
          vp.classList.remove('active');
        }
      });
    });
  });

  // --- SIMULATOR 1: TUNNEL FEA STRESS SOLVER ---
  const tunnelCanvas = document.getElementById('tunnel-canvas');
  const spanSlider = document.getElementById('tunnel-span');
  const spanVal = document.getElementById('span-val');
  const rockSelect = document.getElementById('rock-type');
  const checkLining = document.getElementById('support-lining');
  const checkBolts = document.getElementById('support-bolts');
  const runFeaBtn = document.getElementById('run-fea-btn');

  // Telemetry items
  const telDisp = document.getElementById('telemetry-disp');
  const telSf = document.getElementById('telemetry-sf');
  const telStatus = document.getElementById('telemetry-status');

  const updateTunnelTelemetry = (span, rock, lining, bolts) => {
    let baseDisp = 0;
    let baseSf = 1.0;

    if (rock === 'granite') {
      baseDisp = 2.8;
      baseSf = 2.6;
    } else if (rock === 'sandstone') {
      baseDisp = 14.5;
      baseSf = 1.35;
    } else { // claystone
      baseDisp = 52.0;
      baseSf = 0.72;
    }

    // Apply supports corrections
    if (lining) {
      baseDisp /= 2.5;
      baseSf += 0.55;
    }
    if (bolts) {
      baseDisp /= 1.8;
      baseSf += 0.35;
    }

    // Scale by size
    const sizeMultiplier = span / 8.0;
    const finalDisp = (baseDisp * sizeMultiplier).toFixed(1);
    const finalSf = (baseSf / sizeMultiplier).toFixed(2);

    if (telDisp) telDisp.textContent = `${finalDisp} mm`;
    if (telSf) {
      telSf.textContent = finalSf;
      telSf.className = '';
    }
    if (telStatus) {
      telStatus.className = '';
      if (parseFloat(finalSf) >= 1.5) {
        telSf.classList.add('success');
        telStatus.textContent = 'Stable Elastic Zone';
        telStatus.classList.add('success');
      } else if (parseFloat(finalSf) >= 1.0) {
        telSf.classList.add('warning');
        telStatus.textContent = 'Minor Plastic Yield';
        telStatus.classList.add('warning');
      } else {
        telSf.classList.add('critical');
        telStatus.textContent = 'Tunnel Failure Risk!';
        telStatus.classList.add('critical');
      }
    }
  };

  const drawTunnelSimulation = () => {
    if (!tunnelCanvas) return;
    const ctx = tunnelCanvas.getContext('2d');
    const width = tunnelCanvas.width;
    const height = tunnelCanvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    const span = parseFloat(spanSlider.value);
    const rock = rockSelect.value;
    const lining = checkLining.checked;
    const bolts = checkBolts.checked;

    // Clear Canvas
    ctx.clearRect(0, 0, width, height);

    // Draw background grid
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < width; i += 20) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke();
    }

    const tunnelRadius = span * 11; // canvas pixel scaling

    // Draw Stress Contours (Colored concentric bands)
    let stressRings = [2.2, 1.8, 1.4, 1.1];
    let ringColors = [];

    if (rock === 'granite') {
      ringColors = ['#131e33', '#16284d', '#1b3e75', '#1d4ed8'];
    } else if (rock === 'sandstone') {
      ringColors = ['#1a242d', '#283540', '#4a4b36', '#9a6316'];
    } else { // claystone
      ringColors = ['#281717', '#3d1b1b', '#7f1d1d', '#b91c1c'];
    }

    stressRings.forEach((scale, index) => {
      ctx.beginPath();
      ctx.arc(centerX, centerY, tunnelRadius * scale, 0, Math.PI * 2);
      ctx.fillStyle = ringColors[index];
      ctx.fill();
    });

    // Draw Yield plastic boundary zone (if poor rock and no support)
    if (rock === 'claystone' && (!lining || !bolts)) {
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#f97316';
      ctx.setLineDash([4, 4]);
      ctx.arc(centerX, centerY, tunnelRadius * 1.25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Paint yield fill clouds
      ctx.fillStyle = 'rgba(234, 115, 22, 0.15)';
      ctx.beginPath();
      ctx.arc(centerX, centerY, tunnelRadius * 1.25, 0, Math.PI * 2);
      ctx.fill();
    }

    // Excavation line (Inner core)
    ctx.beginPath();
    ctx.arc(centerX, centerY, tunnelRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#050B14';
    ctx.fill();
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw Shotcrete Lining
    if (lining) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, tunnelRadius - 2, 0, Math.PI * 2);
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 4;
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(centerX, centerY, tunnelRadius - 4, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(2, 132, 199, 0.25)';
      ctx.lineWidth = 8;
      ctx.stroke();
    }

    // Draw Radial Rockbolts
    if (bolts) {
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      const boltCount = 12;
      const boltLength = 35;
      for (let i = 0; i < boltCount; i++) {
        const angle = (i * Math.PI * 2) / boltCount;
        const startX = centerX + Math.cos(angle) * (tunnelRadius - 2);
        const startY = centerY + Math.sin(angle) * (tunnelRadius - 2);
        const endX = centerX + Math.cos(angle) * (tunnelRadius + boltLength);
        const endY = centerY + Math.sin(angle) * (tunnelRadius + boltLength);

        // draw bolt stem
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // draw bolt anchor head plate
        ctx.beginPath();
        ctx.arc(startX, startY, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ea580c';
        ctx.fill();
      }
    }

    // Center Coordinate axis lines
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 4]);
    ctx.beginPath(); ctx.moveTo(centerX, 20); ctx.lineTo(centerX, height - 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, centerY); ctx.lineTo(width - 20, centerY); ctx.stroke();
    ctx.setLineDash([]);
  };

  if (spanSlider) {
    spanSlider.addEventListener('input', () => {
      spanVal.textContent = `${parseFloat(spanSlider.value).toFixed(1)} m`;
      drawTunnelSimulation();
      updateTunnelTelemetry(parseFloat(spanSlider.value), rockSelect.value, checkLining.checked, checkBolts.checked);
    });

    rockSelect.addEventListener('change', () => {
      drawTunnelSimulation();
      updateTunnelTelemetry(parseFloat(spanSlider.value), rockSelect.value, checkLining.checked, checkBolts.checked);
    });

    checkLining.addEventListener('change', () => {
      drawTunnelSimulation();
      updateTunnelTelemetry(parseFloat(spanSlider.value), rockSelect.value, checkLining.checked, checkBolts.checked);
    });

    checkBolts.addEventListener('change', () => {
      drawTunnelSimulation();
      updateTunnelTelemetry(parseFloat(spanSlider.value), rockSelect.value, checkLining.checked, checkBolts.checked);
    });

    runFeaBtn.addEventListener('click', () => {
      runFeaBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Solvers running...';
      runFeaBtn.disabled = true;
      setTimeout(() => {
        drawTunnelSimulation();
        updateTunnelTelemetry(parseFloat(spanSlider.value), rockSelect.value, checkLining.checked, checkBolts.checked);
        runFeaBtn.innerHTML = '<i class="fa-solid fa-play"></i> Execute Stress Analysis';
        runFeaBtn.disabled = false;
      }, 600);
    });
  }

  // --- SIMULATOR 2: GEOTECH SOIL LAB PLOTTERS ---
  const soilSubBtns = document.querySelectorAll('.soil-sub-btn');
  const soilSubViews = document.querySelectorAll('.soil-sub-view');
  
  const shearCanvas = document.getElementById('soil-shear-canvas');
  const sieveCanvas = document.getElementById('soil-sieve-canvas');

  soilSubBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSub = btn.getAttribute('data-soil-sub');
      
      soilSubBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      soilSubViews.forEach(v => {
        if (v.getAttribute('id') === `soil-sub-view-${targetSub}`) {
          v.classList.add('active');
          if (targetSub === 'shear') drawShearSimulation();
          else if (targetSub === 'sieve') drawSieveSimulation();
        } else {
          v.classList.remove('active');
        }
      });
    });
  });

  const drawShearSimulation = () => {
    if (!shearCanvas) return;
    const ctx = shearCanvas.getContext('2d');
    const width = shearCanvas.width;
    const height = shearCanvas.height;

    // Get input numbers
    const n1 = parseFloat(document.getElementById('normal-1').value) || 50;
    const s1 = parseFloat(document.getElementById('shear-1').value) || 45;
    const n2 = parseFloat(document.getElementById('normal-2').value) || 100;
    const s2 = parseFloat(document.getElementById('shear-2').value) || 78;
    const n3 = parseFloat(document.getElementById('normal-3').value) || 150;
    const s3 = parseFloat(document.getElementById('shear-3').value) || 110;

    // Fit linear regression y = mx + c (Mohr-Coulomb: S = c + N*tan(phi))
    const xVals = [n1, n2, n3];
    const yVals = [s1, s2, s3];
    
    const n = 3;
    const sumX = xVals.reduce((a,b)=>a+b, 0);
    const sumY = yVals.reduce((a,b)=>a+b, 0);
    const sumXY = xVals.reduce((a,b,i)=>a + b*yVals[i], 0);
    const sumX2 = xVals.reduce((a,b)=>a + b*b, 0);

    const slope = (n*sumXY - sumX*sumY) / (n*sumX2 - sumX*sumX);
    const cohesion = (sumY - slope*sumX) / n;
    
    const phiRad = Math.atan(slope);
    const phiDeg = (phiRad * 180) / Math.PI;

    // Update telemetry UI
    document.getElementById('telemetry-cohesion').textContent = `${cohesion.toFixed(1)} kPa`;
    document.getElementById('telemetry-friction').textContent = `${phiDeg.toFixed(1)}°`;
    
    const typeLabel = document.getElementById('telemetry-soil-type');
    if (cohesion < 5) {
      typeLabel.textContent = 'Cohesionless Sand';
    } else if (phiDeg < 15) {
      typeLabel.textContent = 'Cohesive Clay';
    } else {
      typeLabel.textContent = 'Sandy Clay / Silt';
    }

    // Clear and draw chart
    ctx.clearRect(0, 0, width, height);

    // Padding parameters
    const padL = 50, padR = 20, padB = 40, padT = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    // Draw axes
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, height - padB);
    ctx.lineTo(width - padR, height - padB);
    ctx.stroke();

    // Chart grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 0.5;
    for (let x = 50; x <= 200; x += 50) {
      let px = padL + (x / 200) * plotW;
      ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, height - padB); ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(x, px, height - padB + 15);
    }
    for (let y = 30; y <= 150; y += 30) {
      let py = height - padB - (y / 150) * plotH;
      ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(width - padR, py); ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '9px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(y, padL - 8, py + 3);
    }

    // Axis Labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Normal Stress (kPa)', padL + plotW/2, height - 10);
    ctx.save();
    ctx.translate(15, padT + plotH/2);
    ctx.rotate(-Math.PI/2);
    ctx.fillText('Shear Stress (kPa)', 0, 0);
    ctx.restore();

    // Plot best-fit line failure envelope
    const yStart = cohesion;
    const yEnd = cohesion + 200 * slope;

    const pX0 = padL;
    const pY0 = height - padB - (yStart / 150) * plotH;
    const pX200 = padL + plotW;
    const pY200 = height - padB - (yEnd / 150) * plotH;

    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pX0, pY0);
    ctx.lineTo(pX200, pY200);
    ctx.stroke();

    // Plot Data coordinates points
    xVals.forEach((x, idx) => {
      let px = padL + (x / 200) * plotW;
      let py = height - padB - (yVals[idx] / 150) * plotH;

      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#ea580c';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
  };

  const drawSieveSimulation = () => {
    if (!sieveCanvas) return;
    const ctx = sieveCanvas.getContext('2d');
    const width = sieveCanvas.width;
    const height = sieveCanvas.height;

    // Sieve weights
    const w475 = parseFloat(document.getElementById('sieve-475').value) || 0;
    const w20 = parseFloat(document.getElementById('sieve-20').value) || 0;
    const w10 = parseFloat(document.getElementById('sieve-10').value) || 0;
    const w0425 = parseFloat(document.getElementById('sieve-0425').value) || 0;
    const w0075 = parseFloat(document.getElementById('sieve-0075').value) || 0;
    const wPan = parseFloat(document.getElementById('sieve-pan').value) || 0;

    const totalWeight = 500.0;
    
    // Cumulative logic
    const ret = [w475, w20, w10, w0425, w0075, wPan];
    let cumRet = [];
    let cumulative = 0;
    ret.forEach(w => {
      cumulative += w;
      cumRet.push(cumulative);
    });

    // Percent finer
    const sizes = [4.75, 2.0, 1.0, 0.425, 0.075];
    const finer = sizes.map((size, idx) => {
      return 100 * (1 - cumRet[idx]/totalWeight);
    });

    // Clear and draw grid (logarithmic grid)
    ctx.clearRect(0, 0, width, height);

    const padL = 50, padR = 20, padB = 40, padT = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    // Draw borders
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, height - padB);
    ctx.lineTo(width - padR, height - padB);
    ctx.stroke();

    // Draw Log scale lines on X-axis (from 0.01 to 10.0 mm)
    const xMin = -2; // 0.01
    const xMax = 1;  // 10.0
    const cycles = xMax - xMin;

    ctx.lineWidth = 0.5;
    for (let c = xMin; c <= xMax; c++) {
      const cycleVal = Math.pow(10, c);
      for (let s = 1; s <= 9; s++) {
        const val = cycleVal * s;
        if (val > 10.0) continue;
        const logVal = Math.log10(val);
        const px = padL + ((logVal - xMin) / cycles) * plotW;

        ctx.strokeStyle = s === 1 ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)';
        ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, height - padB); ctx.stroke();

        if (s === 1) {
          ctx.fillStyle = '#64748B';
          ctx.font = '8px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(val.toFixed(2), px, height - padB + 15);
        }
      }
    }

    // Y grid horizontal lines (finer percentage 0 to 100)
    for (let y = 20; y <= 100; y += 20) {
      let py = height - padB - (y / 100) * plotH;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(width - padR, py); ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '9px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(y + '%', padL - 8, py + 3);
    }

    // Sieve Curve plotting
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    
    sizes.forEach((s, idx) => {
      const logVal = Math.log10(s);
      const px = padL + ((logVal - xMin) / cycles) * plotW;
      const py = height - padB - (finer[idx] / 100) * plotH;

      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // Data coordinate points
    sizes.forEach((s, idx) => {
      const logVal = Math.log10(s);
      const px = padL + ((logVal - xMin) / cycles) * plotW;
      const py = height - padB - (finer[idx] / 100) * plotH;

      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#e11d48';
      ctx.fill();
    });

    // Label axis
    ctx.fillStyle = '#94a3b8';
    ctx.font = '9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Grain Size (mm) - Log Scale', padL + plotW/2, height - 10);
  };

  const drawSoilSimulation = () => {
    const activeSub = document.querySelector('.soil-sub-btn.active');
    if (activeSub) {
      const subVal = activeSub.getAttribute('data-soil-sub');
      if (subVal === 'shear') drawShearSimulation();
      else if (subVal === 'sieve') drawSieveSimulation();
    }
  };

  const plotShearBtn = document.getElementById('plot-shear-btn');
  if (plotShearBtn) {
    plotShearBtn.addEventListener('click', drawShearSimulation);
  }
  const plotSieveBtn = document.getElementById('plot-sieve-btn');
  if (plotSieveBtn) {
    plotSieveBtn.addEventListener('click', drawSieveSimulation);
  }

  // --- SIMULATOR 3: UAV CORRIDOR ROADWAY VISUALIZER ---
  const droneCanvas = document.getElementById('drone-canvas');
  const gradeSlider = document.getElementById('road-grade');
  const gradeVal = document.getElementById('grade-val');
  const chainSlider = document.getElementById('chainage-selector');
  const chainVal = document.getElementById('chainage-val');

  const telCut = document.getElementById('telemetry-cut');
  const telFill = document.getElementById('telemetry-fill');
  const telHaul = document.getElementById('telemetry-haul');

  const profileTopography = [
    [120, 125, 138, 142, 135, 126, 122, 118, 120, 125],
    [125, 138, 145, 140, 132, 124, 118, 112, 115, 120],
    [130, 142, 148, 145, 135, 128, 120, 115, 122, 128],
    [135, 145, 150, 142, 130, 122, 115, 122, 128, 132],
    [128, 132, 138, 135, 125, 118, 112, 118, 124, 130],
    [120, 122, 128, 132, 128, 120, 114, 118, 122, 125]
  ];

  const drawDroneSimulation = () => {
    if (!droneCanvas) return;
    const ctx = droneCanvas.getContext('2d');
    const width = droneCanvas.width;
    const height = droneCanvas.height;

    const roadHeight = parseFloat(gradeSlider.value);
    const chainageIdx = parseInt(chainSlider.value);

    const topo = profileTopography[chainageIdx];

    ctx.clearRect(0, 0, width, height);

    const padL = 40, padR = 20, padB = 40, padT = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    // Draw borders & grid
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= plotW; x += plotW/9) {
      ctx.beginPath(); ctx.moveTo(padL + x, padT); ctx.lineTo(padL + x, height - padB); ctx.stroke();
    }
    for (let y = 110; y <= 160; y += 10) {
      let py = height - padB - ((y - 110) / 50) * plotH;
      ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(width - padR, py); ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '8px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(y + 'm', padL - 8, py + 3);
    }

    const points = topo.map((elev, i) => {
      const px = padL + (i / 9) * plotW;
      const py = height - padB - ((elev - 110) / 50) * plotH;
      return { x: px, y: py, elev: elev };
    });

    const pyRoad = height - padB - ((roadHeight - 110) / 50) * plotH;

    let cutArea = 0;
    let fillArea = 0;

    const getTerrainY = (x) => {
      const tX = (x - padL) / plotW * 9;
      const idx = Math.floor(tX);
      const frac = tX - idx;
      if (idx < 0) return points[0].y;
      if (idx >= 9) return points[9].y;
      return points[idx].y + frac * (points[idx+1].y - points[idx].y);
    };

    for (let x = padL; x <= padL + plotW; x++) {
      const terrainY = getTerrainY(x);
      
      ctx.lineWidth = 1;
      if (terrainY < pyRoad) { // Cut
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.15)';
        ctx.beginPath();
        ctx.moveTo(x, terrainY);
        ctx.lineTo(x, pyRoad);
        ctx.stroke();
        cutArea += (pyRoad - terrainY);
      } else { // Fill
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.15)';
        ctx.beginPath();
        ctx.moveTo(x, pyRoad);
        ctx.lineTo(x, terrainY);
        ctx.stroke();
        fillArea += (terrainY - pyRoad);
      }
    }

    const finalCut = (cutArea * 0.15).toFixed(1);
    const finalFill = (fillArea * 0.15).toFixed(1);
    const netHaul = parseFloat(finalCut) - parseFloat(finalFill);

    if (telCut) telCut.textContent = `${finalCut} m²`;
    if (telFill) telFill.textContent = `${finalFill} m²`;
    if (telHaul) {
      telHaul.className = '';
      if (netHaul > 5.0) {
        telHaul.textContent = `${netHaul.toFixed(1)} m² (Excess Cut)`;
        telHaul.classList.add('warning');
      } else if (netHaul < -5.0) {
        telHaul.textContent = `${Math.abs(netHaul).toFixed(1)} m² (Excess Fill)`;
        telHaul.classList.add('critical');
      } else {
        telHaul.textContent = `Balanced (${Math.abs(netHaul).toFixed(1)} m²)`;
        telHaul.classList.add('success');
      }
    }

    // Draw terrain line
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();

    // Draw road level
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padL, pyRoad);
    ctx.lineTo(width - padR, pyRoad);
    ctx.stroke();
  };

  if (gradeSlider) {
    gradeSlider.addEventListener('input', () => {
      gradeVal.textContent = `${parseFloat(gradeSlider.value).toFixed(1)} m`;
      drawDroneSimulation();
    });

    chainSlider.addEventListener('input', () => {
      const idx = parseInt(chainSlider.value);
      chainVal.textContent = `CH 0+${idx * 200}`;
      drawDroneSimulation();
    });
  }

  // --- SIMULATOR 4: BUILDINGS (SEISMIC SHAKE TABLE) ---
  const buildingCanvas = document.getElementById('building-canvas');
  const storiesSlider = document.getElementById('building-stories');
  const storiesVal = document.getElementById('stories-val');
  const seismicSelect = document.getElementById('seismic-intensity');
  const bracedCheck = document.getElementById('structure-braced');
  const runShakeBtn = document.getElementById('run-shake-btn');

  const telDrift = document.getElementById('telemetry-drift');
  const telPeriod = document.getElementById('telemetry-period');
  const telBuildStatus = document.getElementById('telemetry-build-status');

  let shakeAnimFrameId = null;
  let isShaking = false;
  let shakeStartTime = 0;
  let oscillogramHistory = [];
  const maxHistoryPoints = 120;

  // Initialize history
  const initOscillogramHistory = () => {
    oscillogramHistory = [];
    for (let i = 0; i < maxHistoryPoints; i++) {
      oscillogramHistory.push({ ground: 0, roof: 0 });
    }
  };
  initOscillogramHistory();

  const getBuildingParams = () => {
    const stories = parseInt(storiesSlider ? storiesSlider.value : 3);
    const intensity = seismicSelect ? seismicSelect.value : 'medium';
    const braced = bracedCheck ? bracedCheck.checked : false;

    // Resonant period T = Stories * 0.1, braced decreases it by 1.5x
    let T = stories * 0.1;
    if (braced) T /= 1.5;

    // PGA multiplier
    let pga = 0.35;
    if (intensity === 'low') pga = 0.15;
    else if (intensity === 'high') pga = 0.65;

    // Base drift calculation
    const baseDrift = pga * Math.pow(stories, 1.2) * 0.95;
    const peakDrift = braced ? (baseDrift / 3.5) : baseDrift;

    return { stories, intensity, braced, T, pga, peakDrift };
  };

  const updateBuildingTelemetry = () => {
    const { T, peakDrift } = getBuildingParams();

    if (telPeriod) telPeriod.textContent = `${T.toFixed(2)} s`;
    if (telDrift) telDrift.textContent = `${peakDrift.toFixed(2)}%`;

    if (telBuildStatus) {
      telBuildStatus.className = '';
      if (peakDrift < 1.0) {
        telBuildStatus.textContent = 'Safe / Intact';
        telBuildStatus.classList.add('success');
      } else if (peakDrift < 1.5) {
        telBuildStatus.textContent = 'Minor Cracking / Drift Warning';
        telBuildStatus.classList.add('warning');
      } else {
        telBuildStatus.textContent = 'Critical Damage / Shear Yielding!';
        telBuildStatus.classList.add('critical');
      }
    }
  };

  const drawBuildingSimulation = (t = 0) => {
    if (!buildingCanvas) return;
    const ctx = buildingCanvas.getContext('2d');
    const width = buildingCanvas.width;
    const height = buildingCanvas.height;

    const { stories, intensity, braced, T, pga, peakDrift } = getBuildingParams();

    // Clear Canvas
    ctx.clearRect(0, 0, width, height);

    // 1. Draw subtle background grid for structural frame
    ctx.strokeStyle = '#101c2e';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < width; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 240); ctx.stroke();
    }
    for (let y = 0; y < 240; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }

    // 2. Compute dynamic shake table displacements
    let dx0 = 0;
    let groundAmp = 0;
    
    // A_ground scale
    if (intensity === 'low') groundAmp = 6;
    else if (intensity === 'high') groundAmp = 25;
    else groundAmp = 14;

    if (isShaking && t > 0) {
      if (t < 5.0) {
        // Excitation phase: modulated sine wave
        const env = Math.sin(Math.PI * t / 5.0); // starts at 0, peaks at 2.5s, ends at 0
        dx0 = groundAmp * Math.sin(2 * Math.PI * 2.5 * t) * env;
      } else {
        // Free vibration & damping phase: ground is still, building continues to sway
        dx0 = 0;
      }
    }

    // Story dynamics coordinates
    const floorHeight = 32;
    const baseY = 230;
    const baseWidth = 100;
    const leftAnchor = 150;
    const rightAnchor = 250;

    let floorCoords = [{ xL: leftAnchor + dx0, xR: rightAnchor + dx0, y: baseY }];

    for (let i = 1; i <= stories; i++) {
      let dxi = dx0;
      if (isShaking && t > 0) {
        const naturalFreq = 1.0 / T;
        let relativeAmp = 0;
        if (braced) {
          relativeAmp = groundAmp * 0.22;
        } else {
          relativeAmp = groundAmp * 0.65 * Math.sqrt(stories);
        }

        // Relative sway oscillation with phase lag
        let relativeSway = relativeAmp * (i / stories) * Math.sin(2 * Math.PI * naturalFreq * t - 0.25 * i);

        // Free damping decay envelope after 5 seconds
        if (t >= 5.0) {
          const decay = Math.exp(-3.5 * (t - 5.0)); // fast structural damping
          relativeSway *= decay;
        }

        dxi = dx0 + relativeSway;
      }

      floorCoords.push({
        xL: leftAnchor + dxi,
        xR: rightAnchor + dxi,
        y: baseY - i * floorHeight
      });
    }

    // Update history for scrolling oscillogram
    if (isShaking && t > 0) {
      const currentGround = dx0;
      const currentRoof = floorCoords[stories].xL - leftAnchor; // absolute top displacement
      oscillogramHistory.push({ ground: currentGround, roof: currentRoof });
      if (oscillogramHistory.length > maxHistoryPoints) {
        oscillogramHistory.shift();
      }
    }

    // 3. Draw Shake Table rollers and piston actuator
    // Track guide
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(30, baseY + 14);
    ctx.lineTo(370, baseY + 14);
    ctx.stroke();

    // Table bearings / rollers (wheels)
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1;
    const rollerPositions = [100, 200, 300];
    rollerPositions.forEach(rx => {
      ctx.beginPath();
      ctx.arc(rx + dx0, baseY + 8, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Actuator piston block (left)
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.fillRect(10, baseY - 5, 25, 10);
    ctx.strokeRect(10, baseY - 5, 25, 10);
    // Actuator stem rod
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(35, baseY);
    ctx.lineTo(50 + dx0, baseY);
    ctx.stroke();

    // Table plate
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.rect(40 + dx0, baseY, 320, 4);
    ctx.fill();
    ctx.stroke();

    // 4. Draw Building Frame
    for (let i = 1; i <= stories; i++) {
      const prev = floorCoords[i-1];
      const curr = floorCoords[i];

      // Draw Shear Wall background (if braced option is checked)
      if (braced) {
        ctx.fillStyle = 'rgba(2, 132, 199, 0.07)';
        ctx.beginPath();
        ctx.moveTo(prev.xL, prev.y);
        ctx.lineTo(curr.xL, curr.y);
        ctx.lineTo(curr.xR, curr.y);
        ctx.lineTo(prev.xR, prev.y);
        ctx.closePath();
        ctx.fill();

        // Diagonal steel X-bracing lines
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(prev.xL, prev.y);
        ctx.lineTo(curr.xR, curr.y);
        ctx.moveTo(prev.xR, prev.y);
        ctx.lineTo(curr.xL, curr.y);
        ctx.stroke();
      }

      // Concrete Columns (vertical beams)
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(prev.xL, prev.y);
      ctx.lineTo(curr.xL, curr.y);
      ctx.moveTo(prev.xR, prev.y);
      ctx.lineTo(curr.xR, curr.y);
      ctx.stroke();

      // Concrete floor slabs (horizontal beams)
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(curr.xL, curr.y);
      ctx.lineTo(curr.xR, curr.y);
      ctx.stroke();

      // Joint node reinforcement plates
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(curr.xL - 4, curr.y - 4, 8, 8);
      ctx.fillRect(curr.xR - 4, curr.y - 4, 8, 8);
    }

    // Footing foundation block anchors
    ctx.fillStyle = '#475569';
    ctx.fillRect(leftAnchor + dx0 - 8, baseY - 4, 16, 8);
    ctx.fillRect(rightAnchor + dx0 - 8, baseY - 4, 16, 8);

    // 5. Draw Shear Cracks (if damage is critical and unbraced)
    // Cracks accumulate at joints of lower levels
    if (peakDrift >= 1.5 && !braced) {
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 2;

      // Draw jagged crack on Left column, 1st story
      const joint = floorCoords[1];
      const baseJ = floorCoords[0];
      const midY = (joint.y + baseJ.y) / 2;
      const midXL = (joint.xL + baseJ.xL) / 2;

      ctx.beginPath();
      ctx.moveTo(midXL - 3, midY - 6);
      ctx.lineTo(midXL + 3, midY - 2);
      ctx.lineTo(midXL - 4, midY + 2);
      ctx.lineTo(midXL + 3, midY + 6);
      ctx.stroke();

      // Draw jagged crack on Right column, 1st story
      const midXR = (joint.xR + baseJ.xR) / 2;
      ctx.beginPath();
      ctx.moveTo(midXR + 3, midY - 6);
      ctx.lineTo(midXR - 3, midY - 2);
      ctx.lineTo(midXR + 4, midY + 2);
      ctx.lineTo(midXR - 3, midY + 6);
      ctx.stroke();

      // If high stories, draw on 2nd story too
      if (stories >= 3) {
        const joint2 = floorCoords[2];
        const midY2 = (joint2.y + joint.y) / 2;
        const midXL2 = (joint2.xL + joint.xL) / 2;

        ctx.beginPath();
        ctx.moveTo(midXL2 - 2, midY2 - 5);
        ctx.lineTo(midXL2 + 3, midY2 - 1);
        ctx.lineTo(midXL2 - 3, midY2 + 3);
        ctx.stroke();
      }
    }

    // 6. Draw DYNAMIC MOTION OSCILLOGRAM at the bottom half
    const oscY = 260;
    const oscH = 80;
    const oscMid = oscY + oscH / 2;

    // Grid boundary separator
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, oscY - 5);
    ctx.lineTo(width, oscY - 5);
    ctx.stroke();

    // Oscillogram panel background
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, oscY, width, oscH);

    // Subtle horizontal gridlines
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(0, oscMid);
    ctx.lineTo(width, oscMid);
    ctx.moveTo(0, oscMid - 25);
    ctx.lineTo(width, oscMid - 25);
    ctx.moveTo(0, oscMid + 25);
    ctx.lineTo(width, oscMid + 25);
    ctx.stroke();

    // Plot curves
    ctx.lineWidth = 1.5;

    // A. Draw Ground input acceleration line (Grey)
    ctx.strokeStyle = '#475569';
    ctx.beginPath();
    for (let i = 0; i < oscillogramHistory.length; i++) {
      const px = (i / maxHistoryPoints) * width;
      const py = oscMid + (oscillogramHistory[i].ground * 1.1);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // B. Draw Roof displacement response line (Orange/Yellow or Red if critical)
    ctx.strokeStyle = (peakDrift >= 1.5 && !braced) ? '#F43F5E' : '#EAB308';
    ctx.beginPath();
    for (let i = 0; i < oscillogramHistory.length; i++) {
      const px = (i / maxHistoryPoints) * width;
      const py = oscMid + (oscillogramHistory[i].roof * 1.1);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Small telemetry watermark labels inside oscillogram
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.font = '8px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('INPUT: GROUND EXCITATION (g)', 8, oscY + 12);
    
    ctx.fillStyle = (peakDrift >= 1.5 && !braced) ? '#f43f5e' : '#eab308';
    ctx.fillText('OUTPUT: ROOF DRIFT (RELATIVE)', 8, oscY + 22);
  };

  // Run Button shake trigger
  if (runShakeBtn) {
    runShakeBtn.addEventListener('click', () => {
      if (isShaking) return;

      isShaking = true;
      runShakeBtn.disabled = true;
      runShakeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Actuator Active...';

      initOscillogramHistory();
      shakeStartTime = performance.now();

      const animate = (timestamp) => {
        if (!isShaking) return;
        const elapsed = (timestamp - shakeStartTime) / 1000;

        if (elapsed >= 7.0) {
          // Finish test
          isShaking = false;
          runShakeBtn.disabled = false;
          runShakeBtn.innerHTML = '<i class="fa-solid fa-house-chimney-crack"></i> Start Shake Table Test';
          drawBuildingSimulation(0);
          updateBuildingTelemetry();
          return;
        }

        drawBuildingSimulation(elapsed);
        shakeAnimFrameId = requestAnimationFrame(animate);
      };

      shakeAnimFrameId = requestAnimationFrame(animate);
    });
  }

  // Hook up event listeners for inputs
  if (storiesSlider) {
    storiesSlider.addEventListener('input', () => {
      storiesVal.textContent = `${storiesSlider.value} Stories`;
      updateBuildingTelemetry();
      drawBuildingSimulation(0);
    });
  }

  if (seismicSelect) {
    seismicSelect.addEventListener('change', () => {
      updateBuildingTelemetry();
      drawBuildingSimulation(0);
    });
  }

  if (bracedCheck) {
    bracedCheck.addEventListener('change', () => {
      updateBuildingTelemetry();
      drawBuildingSimulation(0);
    });
  }

  // Initial draw
  updateBuildingTelemetry();
  drawBuildingSimulation(0);

});
