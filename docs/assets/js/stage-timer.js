// Stage Timer for Lab Documentation
// Tracks time spent on each stage

const TIMER_TEXTS = {
  es: {
    title: 'Tiempo en esta etapa',
    start: 'Iniciar',
    pause: 'Pausar',
    finish: 'Finalizar Etapa',
    reset: 'Reiniciar',
    completed: '¡Etapa completada!',
    totalTime: 'Tiempo total',
    saved: 'Registrado en tu navegador',
    confirmReset: '¿Estás seguro de reiniciar el timer de esta etapa?',
    startFirst: '⚠️ Inicia el timer primero para registrar tu tiempo.'
  },
  en: {
    title: 'Time on this stage',
    start: 'Start',
    pause: 'Pause',
    finish: 'Finish Stage',
    reset: 'Reset',
    completed: 'Stage completed!',
    totalTime: 'Total time',
    saved: 'Saved in your browser',
    confirmReset: 'Are you sure you want to reset the timer for this stage?',
    startFirst: '⚠️ Start the timer first to record your time.'
  }
};

// The page language comes from <html lang="...">; Spanish is the default
const T = TIMER_TEXTS[document.documentElement.lang] || TIMER_TEXTS.es;

class StageTimer {
  constructor(stageId, stageName) {
    this.stageId = stageId;
    this.stageName = stageName;
    this.interval = null;
    this.startTime = null;
    this.elapsedTime = 0;
    this.isRunning = false;
    
    // Load saved state
    this.loadState();
    
    // Initialize UI
    this.initUI();
  }
  
  loadState() {
    const savedState = localStorage.getItem(`stage_${this.stageId}`);
    if (savedState) {
      const state = JSON.parse(savedState);
      this.elapsedTime = state.elapsedTime || 0;
      this.isRunning = state.isRunning || false;
      
      if (this.isRunning) {
        this.startTime = Date.now() - this.elapsedTime;
      }
    }
  }
  
  saveState() {
    const state = {
      elapsedTime: this.elapsedTime,
      isRunning: this.isRunning,
      stageName: this.stageName
    };
    localStorage.setItem(`stage_${this.stageId}`, JSON.stringify(state));
  }
  
  initUI() {
    const timerContainer = document.getElementById('stage-timer');
    if (!timerContainer) return;
    
    timerContainer.innerHTML = `
      <div class="timer-box">
        <div class="timer-header">
          <span class="timer-icon">⏱️</span>
          <span class="timer-title">${T.title}</span>
        </div>
        <div class="timer-display" id="timer-display">00:00:00</div>
        <div class="timer-controls">
          <button id="timer-start" class="timer-btn timer-btn-start">▶️ ${T.start}</button>
          <button id="timer-pause" class="timer-btn timer-btn-pause" style="display:none;">⏸️ ${T.pause}</button>
          <button id="timer-finish" class="timer-btn timer-btn-finish">✅ ${T.finish}</button>
          <button id="timer-reset" class="timer-btn timer-btn-reset">🔄 ${T.reset}</button>
        </div>
        <div class="timer-info" id="timer-info"></div>
      </div>
    `;
    
    // Event listeners
    document.getElementById('timer-start').addEventListener('click', () => this.start());
    document.getElementById('timer-pause').addEventListener('click', () => this.pause());
    document.getElementById('timer-finish').addEventListener('click', () => this.finish());
    document.getElementById('timer-reset').addEventListener('click', () => this.reset());
    
    // Update display
    this.updateDisplay();
    
    // Resume if was running
    if (this.isRunning) {
      this.start();
    }
  }
  
  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.startTime = Date.now() - this.elapsedTime;
    
    document.getElementById('timer-start').style.display = 'none';
    document.getElementById('timer-pause').style.display = 'inline-block';
    
    this.interval = setInterval(() => {
      this.elapsedTime = Date.now() - this.startTime;
      this.updateDisplay();
      this.saveState();
    }, 1000);
    
    this.saveState();
  }
  
  pause() {
    if (!this.isRunning) return;
    
    this.isRunning = false;
    clearInterval(this.interval);
    
    document.getElementById('timer-start').style.display = 'inline-block';
    document.getElementById('timer-pause').style.display = 'none';
    
    this.saveState();
  }
  
  finish() {
    this.pause();
    
    const hours = Math.floor(this.elapsedTime / 3600000);
    const minutes = Math.floor((this.elapsedTime % 3600000) / 60000);
    const seconds = Math.floor((this.elapsedTime % 60000) / 1000);
    
    let timeText = '';
    if (hours > 0) timeText += `${hours}h `;
    if (minutes > 0) timeText += `${minutes}m `;
    timeText += `${seconds}s`;
    
    // Save completion
    const completionKey = `stage_${this.stageId}_completed`;
    const completionData = {
      stageName: this.stageName,
      timeSpent: this.elapsedTime,
      timeText: timeText,
      completedAt: new Date().toISOString()
    };
    localStorage.setItem(completionKey, JSON.stringify(completionData));
    
    // Show completion message
    const infoDiv = document.getElementById('timer-info');
    infoDiv.innerHTML = `
      <div class="timer-completion">
        🎉 <strong>${T.completed}</strong><br>
        ${T.totalTime}: <strong>${timeText}</strong><br>
        <small>${T.saved}</small>
      </div>
    `;
    
    // Update total lab time
    this.updateTotalTime();
  }
  
  reset() {
    if (confirm(T.confirmReset)) {
      this.pause();
      this.elapsedTime = 0;
      this.updateDisplay();
      document.getElementById('timer-info').innerHTML = '';
      this.saveState();
    }
  }
  
  updateDisplay() {
    const hours = Math.floor(this.elapsedTime / 3600000);
    const minutes = Math.floor((this.elapsedTime % 3600000) / 60000);
    const seconds = Math.floor((this.elapsedTime % 60000) / 1000);
    
    const display = document.getElementById('timer-display');
    if (display) {
      display.textContent = 
        String(hours).padStart(2, '0') + ':' +
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0');
    }
  }
  
  updateTotalTime() {
    let totalTime = 0;
    const stages = ['etapa1', 'etapa2', 'etapa2-1', 'etapa2-2', 'etapa3'];
    
    stages.forEach(stageId => {
      const completionKey = `stage_${stageId}_completed`;
      const data = localStorage.getItem(completionKey);
      if (data) {
        const completion = JSON.parse(data);
        totalTime += completion.timeSpent;
      }
    });
    
    if (totalTime > 0) {
      localStorage.setItem('lab_total_time', totalTime.toString());
    }
  }
  
  static showTotalTime() {
    const totalTime = parseInt(localStorage.getItem('lab_total_time') || '0');
    
    if (totalTime > 0) {
      const hours = Math.floor(totalTime / 3600000);
      const minutes = Math.floor((totalTime % 3600000) / 60000);
      
      let timeText = '';
      if (hours > 0) timeText += `${hours}h `;
      if (minutes > 0) timeText += `${minutes}m`;
      
      return timeText || '< 1m';
    }
    
    return '0m';
  }
  
  static getAllCompletions() {
    const stages = [
      { id: 'etapa1', name: 'Etapa 1: Preparación del Ambiente' },
      { id: 'etapa2', name: 'Etapa 2: Métricas Iniciales' },
      { id: 'etapa2-1', name: 'Etapa 2.1: Dashboard Base en Grafana' },
      { id: 'etapa2-2', name: 'Etapa 2.2: Propuesta de Métrica Personalizada' },
      { id: 'etapa3', name: 'Etapa 3: Experimentación y Análisis' }
    ];
    
    const completions = [];
    stages.forEach(stage => {
      const completionKey = `stage_${stage.id}_completed`;
      const data = localStorage.getItem(completionKey);
      if (data) {
        const completion = JSON.parse(data);
        completions.push({
          ...stage,
          ...completion
        });
      }
    });
    
    return completions;
  }
}

// Initialize timer when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('⏱️ Timer system initializing...');
  const timerContainer = document.getElementById('stage-timer');
  
  if (timerContainer) {
    const stageId = timerContainer.getAttribute('data-stage-id');
    const stageName = timerContainer.getAttribute('data-stage-name');
    console.log('✅ Timer found for:', stageName, '(ID:', stageId + ')');
    
    const timer = new StageTimer(stageId, stageName);
    
    // Setup finish button if exists
    setupFinishButton(stageId, stageName, timer);
  } else {
    console.warn('⚠️ No timer container found on this page');
  }
});

// Setup finish button
function setupFinishButton(stageId, stageName, timerInstance) {
  const finishBtn = document.getElementById('finish-stage-btn');
  
  if (!finishBtn) {
    console.warn('⚠️ No finish button found on this page');
    return;
  }
  
  const nextUrl = finishBtn.getAttribute('data-next-url');
  console.log('✅ Finish button found, next URL:', nextUrl);
  
  finishBtn.addEventListener('click', function() {
    console.log('👆 Finish button clicked');
    
    // Save the time
    if (timerInstance.elapsedTime > 0) {
      timerInstance.finish();
      
      // Wait a moment to show completion message
      setTimeout(() => {
        if (nextUrl && nextUrl.trim() !== '') {
          // Navigate to next stage
          window.location.href = nextUrl;
        } else {
          // Last stage: scroll to summary
          const summary = document.getElementById('time-summary-container');
          if (summary) {
            summary.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // Reload the summary to show updated times
            window.location.reload();
          }
        }
      }, 1500);
    } else {
      // No time registered
      if (nextUrl && nextUrl.trim() !== '') {
        window.location.href = nextUrl;
      } else {
        alert(T.startFirst);
      }
    }
  });
}

// Show custom dialog for saving time
function showSaveTimeDialog(stageName, timeText, onSave, onSkip) {
  // Create modal overlay
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    animation: fadeIn 0.3s;
  `;
  
  // Create modal content
  const modal = document.createElement('div');
  modal.style.cssText = `
    background: white;
    padding: 30px;
    border-radius: 12px;
    max-width: 500px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    animation: slideIn 0.3s;
  `;
  
  modal.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 3rem; margin-bottom: 15px;">⏱️</div>
      <h2 style="margin: 0 0 15px 0; color: #333;">¿Guardar tiempo de esta etapa?</h2>
      <p style="color: #666; margin: 10px 0; line-height: 1.6;">
        Estás a punto de pasar a la siguiente etapa.<br>
        <strong style="color: #667eea;">${stageName}</strong>
      </p>
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <div style="font-size: 0.9rem; opacity: 0.9; margin-bottom: 5px;">Tiempo transcurrido:</div>
        <div style="font-size: 2rem; font-weight: bold; font-family: 'Courier New', monospace;">${timeText}</div>
      </div>
      <p style="color: #666; font-size: 0.9rem; margin-bottom: 25px;">
        ¿Quieres registrar este tiempo como completado?<br>
        <small style="opacity: 0.8;">Podrás ver un resumen al final del laboratorio</small>
      </p>
      <div style="display: flex; gap: 10px; justify-content: center;">
        <button id="save-time-btn" style="
          background: #10b981;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          transition: all 0.3s;
        ">✅ Sí, Guardar Tiempo</button>
        <button id="skip-time-btn" style="
          background: #6b7280;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 600;
          transition: all 0.3s;
        ">⏭️ Continuar sin Guardar</button>
      </div>
    </div>
  `;
  
  // Add CSS animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideIn {
      from { transform: translateY(-50px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    #save-time-btn:hover {
      background: #059669;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
    }
    #skip-time-btn:hover {
      background: #4b5563;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(107, 114, 128, 0.4);
    }
  `;
  document.head.appendChild(style);
  
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
  
  // Add event listeners
  document.getElementById('save-time-btn').addEventListener('click', () => {
    document.body.removeChild(overlay);
    onSave();
  });
  
  document.getElementById('skip-time-btn').addEventListener('click', () => {
    document.body.removeChild(overlay);
    onSkip();
  });
  
  // Close on overlay click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      document.body.removeChild(overlay);
      onSkip();
    }
  });
}
