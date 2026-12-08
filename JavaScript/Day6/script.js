class Clock {
  hours;
  minutes;
  seconds;
  #intervalId;
  constructor(time) {
    const t = time.split(":");
    this.hours = parseInt(t[0]);
    this.minutes = parseInt(t[1]);
    this.seconds = parseInt(t[2]);
  }
  static formatTime(hours, minutes, seconds) {
    return `${hours.toString()}:${minutes.toString()}:${seconds.toString()}`;
  }
  #tick() {
    this.seconds++;
    if (this.seconds >= 60) {
      this.seconds = 0;
      this.minutes++;
    }
    if (this.minutes >= 60) {
      this.minutes = 0;
      this.hours++;
    }
    if (this.hours >= 24) {
      this.hours = 0;
    }
  }
  start(onTick = () => {}) {
    if (this.#intervalId) return;
    this.#intervalId = setInterval(() => {
      this.#tick();
      console.log(this.getTime());
      onTick();
    }, 1000);
  }
  stop() {
    clearInterval(this.#intervalId);
    this.#intervalId = null;
  }
  getTime() {
    return Clock.formatTime(this.hours, this.minutes, this.seconds);
  }
}

class AlarmClock extends Clock {
  #alarmTime;

  constructor(time, alarmTime) {
    super(time);
    this.#alarmTime = alarmTime;
  }

  #checkAlarm() {
    if (this.getTime() === this.#alarmTime) {
      console.log("ALARM! Wake up!");
      super.stop();
    }
  }
  start() {
    super.start(() => this.#checkAlarm());
  }

  setAlarm(newAlarmTime) {
    this.#alarmTime = newAlarmTime;
  }
}

const sleepAlarm = new AlarmClock("23:59:55", "0:0:0");
sleepAlarm.start();
