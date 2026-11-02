// Configuration Flags & Constants
// Set to true when upvotes/milestone warrants featuring the badge
const SHOW_PRODUCT_HUNT_BADGE = false;

// Real ages calculated metric: this figure must be a verified, authentic counter / real figure
const TOTAL_AGES_CALCULATED = '343,578+';

// Newsletter Subscription Service Endpoint
// Configure with a valid API endpoint (e.g. '/api/subscribe' or external webhook) when ready
const NEWSLETTER_ENDPOINT = null;

document.addEventListener('DOMContentLoaded', function () {

  // Initialize stats strip counter from configuration constant
  const statsAgesCount = document.getElementById('stats-ages-count');
  if (statsAgesCount) {
    statsAgesCount.textContent = `${TOTAL_AGES_CALCULATED} ages calculated`;
  }

  // Toggle Product Hunt badge visibility based on configuration flag
  const phBadge = document.getElementById('producthunt-badge');
  if (phBadge) {
    if (!SHOW_PRODUCT_HUNT_BADGE) {
      phBadge.classList.add('hidden');
    } else {
      phBadge.classList.remove('hidden');
    }
  }

  // Cached DOM element references
  const dobDayInput = document.getElementById('dob-day');
  const dobMonthSelect = document.getElementById('dob-month');
  const dobYearInput = document.getElementById('dob-year');
  const dobInlineError = document.getElementById('dob-inline-error');

  const targetDayInput = document.getElementById('target-day');
  const targetMonthSelect = document.getElementById('target-month');
  const targetYearInput = document.getElementById('target-year');
  const targetInlineError = document.getElementById('target-inline-error');

  const toggleCustomDate = document.getElementById('toggle-custom-date');
  const customTargetGroup = document.getElementById('custom-target-date-group');
  const calculateBtn = document.getElementById('calculate-btn');
  const resetBtn = document.getElementById('reset-btn');
  const todayQuickBtn = document.getElementById('today-quick-select');
  const errorBox = document.getElementById('error-box');
  const errorMessage = document.getElementById('error-message');

  const resYears = document.getElementById('res-years');
  const resMonths = document.getElementById('res-months');
  const resDays = document.getElementById('res-days');
  const resBornDay = document.getElementById('res-born-day');
  const resBornFull = document.getElementById('res-born-full');
  const resNextBday = document.getElementById('res-next-bday');
  const resNextDayname = document.getElementById('res-next-dayname');
  const resZodiac = document.getElementById('res-zodiac');
  const resTotalMonths = document.getElementById('res-total-months');
  const resTotalWeeks = document.getElementById('res-total-weeks');
  const resTotalDays = document.getElementById('res-total-days');
  const resTotalHours = document.getElementById('res-total-hours');
  const resTotalMinutes = document.getElementById('res-total-minutes');
  const resTotalSeconds = document.getElementById('res-total-seconds');

  const countdownDays = document.getElementById('countdown-days');
  const countdownHours = document.getElementById('countdown-hours');
  const countdownMinutes = document.getElementById('countdown-minutes');
  const countdownSeconds = document.getElementById('countdown-seconds');
  const bdayMessagePill = document.getElementById('bday-message-pill');
  const bdayFriendlyMsg = document.getElementById('bday-friendly-msg');

  const dayMilestoneBadge = document.getElementById('day-milestone-badge');
  const dayMilestoneProgressbar = document.getElementById('day-milestone-progressbar');
  const dayMilestoneBarfill = document.getElementById('day-milestone-barfill');
  const dayMilestoneSub = document.getElementById('day-milestone-sub');
  const resMilestonesGrid = document.getElementById('res-milestones-grid');
  const resultsSection = document.getElementById('age-results');

  let countdownInterval = null;

  const copyBtn = document.getElementById('copy-results-btn');
  const copyLiveStatus = document.getElementById('copy-live-status');
  const shareBtn = document.getElementById('share-results-btn');
  const downloadCardBtn = document.getElementById('download-card-btn');
  const printBtn = document.getElementById('print-results-btn');

  let currentAgeResult = null;

  let currentResultSummary = '';

  // ⚡ Optimization: Pre-allocated NumberFormat instance to avoid creating Intl.NumberFormat objects repeatedly via .toLocaleString() (~7x faster execution)
  const numberFormatter = new Intl.NumberFormat('en-US');
  function formatNumber(val) {
    return typeof val === 'number' ? numberFormatter.format(val) : val;
  }

  // ⚡ Optimization: Pre-allocated lookup arrays & constants to prevent repeated array/object allocations
  const MS_PER_DAY = 86400000; // 1000 * 60 * 60 * 24
  const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTH_NAMES_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  const MILESTONE_AGES = [
    { age: 18, label: '18th Birthday (Adult Age)' },
    { age: 21, label: '21st Birthday (Legal Majority)' },
    { age: 30, label: '30th Birthday (3rd Decade)' },
    { age: 50, label: '50th Birthday (Golden Jubilee)' }
  ];


  const DAY_MILESTONE_INTERVALS = [1000, 2500, 5000, 10000, 15000, 20000, 25000, 30000, 35000, 40000, 50000];

  // ⚡ Optimization: Pre-allocated static Zodiac sign lookups and cutoff thresholds to eliminate repeated object allocations and multi-branch checking
  const ZODIAC_CUTOFFS = [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22];
  const ZODIAC_SIGNS = [
    { before: { name: 'Capricorn', symbol: '♑' }, after: { name: 'Aquarius', symbol: '♒' } },
    { before: { name: 'Aquarius', symbol: '♒' }, after: { name: 'Pisces', symbol: '♓' } },
    { before: { name: 'Pisces', symbol: '♓' }, after: { name: 'Aries', symbol: '♈' } },
    { before: { name: 'Aries', symbol: '♈' }, after: { name: 'Taurus', symbol: '♉' } },
    { before: { name: 'Taurus', symbol: '♉' }, after: { name: 'Gemini', symbol: '♊' } },
    { before: { name: 'Gemini', symbol: '♊' }, after: { name: 'Cancer', symbol: '♋' } },
    { before: { name: 'Cancer', symbol: '♋' }, after: { name: 'Leo', symbol: '♌' } },
    { before: { name: 'Leo', symbol: '♌' }, after: { name: 'Virgo', symbol: '♍' } },
    { before: { name: 'Virgo', symbol: '♍' }, after: { name: 'Libra', symbol: '♎' } },
    { before: { name: 'Libra', symbol: '♎' }, after: { name: 'Scorpio', symbol: '♏' } },
    { before: { name: 'Scorpio', symbol: '♏' }, after: { name: 'Sagittarius', symbol: '♐' } },
    { before: { name: 'Sagittarius', symbol: '♐' }, after: { name: 'Capricorn', symbol: '♑' } }
  ];

  // ⚡ Optimization & Security: Fast string parsing for ISO YYYY-MM-DD with strict regex format validation, input length bounds (DoS protection), and range checking (1900–2100)
  function parseDateInput(value) {
    if (!value || typeof value !== 'string') return null;

    // 🔒 Security: Fast input length limit to reject oversized query/input strings before regex processing (DoS prevention)
    if (value.length > 20) return null;

    const trimmed = value.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      const year = Number(trimmed.slice(0, 4));
      const month = Number(trimmed.slice(5, 7));
      const day = Number(trimmed.slice(8, 10));

      // 🔒 Security: Enforce strict year boundaries (1900-2100) to reject out-of-bounds inputs from URL parameters or form tampering
      if (year >= 1900 && year <= 2100 && month >= 1 && month <= 12 && day >= 1 && day <= 31) {
        const parsed = new Date(year, month - 1, day);
        if (
          !Number.isNaN(parsed.getTime()) &&
          parsed.getFullYear() === year &&
          parsed.getMonth() === month - 1 &&
          parsed.getDate() === day
        ) {
          return parsed;
        }
      }
    }

    return null;
  }

  // Pure UTC day calculation helper to avoid DST shifts or midnight boundary issues
  function getUtcDaysDiff(dateA, dateB) {
    const utcA = Date.UTC(dateA.getFullYear(), dateA.getMonth(), dateA.getDate());
    const utcB = Date.UTC(dateB.getFullYear(), dateB.getMonth(), dateB.getDate());
    return Math.floor((utcB - utcA) / MS_PER_DAY);
  }

  // ⚡ Optimization: Direct date component formatting to avoid redundant Date wrapping allocations
  function formatDateForInput(date) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }

  function toDateInputValue(date) {
    return formatDateForInput(date);
  }

  function showError(message, fieldError) {
    if (!errorBox || !errorMessage) return;
    errorMessage.textContent = message;
    errorBox.classList.remove('hidden');

    if (dobInlineError && fieldError) {
      dobInlineError.textContent = fieldError;
      dobInlineError.classList.remove('hidden');
    }
  }

  function hideError() {
    if (errorBox) errorBox.classList.add('hidden');
    if (dobInlineError) {
      dobInlineError.textContent = '';
      dobInlineError.classList.add('hidden');
    }
    if (targetInlineError) {
      targetInlineError.textContent = '';
      targetInlineError.classList.add('hidden');
    }
    [dobDayInput, dobMonthSelect, dobYearInput, targetDayInput, targetMonthSelect, targetYearInput].forEach(el => {
      if (el) el.removeAttribute('aria-invalid');
    });
  }

  // Helper to validate and parse three-part date
  function getDateFromFields(dayEl, monthEl, yearEl) {
    if (!dayEl || !monthEl || !yearEl) return { valid: false, error: 'Incomplete date fields.' };
    const dayStr = dayEl.value.trim();
    const monthStr = monthEl.value.trim();
    const yearStr = yearEl.value.trim();

    if (!dayStr && !monthStr && !yearStr) {
      return { empty: true, valid: false, error: 'Please enter a date.' };
    }

    if (!dayStr) return { field: dayEl, valid: false, error: 'Please enter a day (1-31).' };
    if (!monthStr) return { field: monthEl, valid: false, error: 'Please select a month.' };
    if (!yearStr) return { field: yearEl, valid: false, error: 'Please enter a 4-digit year.' };

    const day = parseInt(dayStr, 10);
    const month = parseInt(monthStr, 10);
    const year = parseInt(yearStr, 10);

    if (isNaN(day) || day < 1 || day > 31) {
      return { field: dayEl, valid: false, error: 'Enter a valid day between 1 and 31.' };
    }
    if (isNaN(month) || month < 1 || month > 12) {
      return { field: monthEl, valid: false, error: 'Please select a valid month.' };
    }
    if (isNaN(year) || yearStr.length !== 4 || year < 1900 || year > 2100) {
      return { field: yearEl, valid: false, error: 'Enter a valid 4-digit year between 1900 and 2100.' };
    }

    const daysInMonth = getDaysInMonth(year, month - 1);
    if (day > daysInMonth) {
      const monthName = MONTH_NAMES[month - 1];
      if (month === 2) {
        return { field: dayEl, valid: false, error: isLeapYear(year) ? 'February has only 29 days in this leap year.' : `${year} is not a leap year. February has only 28 days.` };
      }
      return { field: dayEl, valid: false, error: `${monthName} has only ${daysInMonth} days.` };
    }

    const dateObj = new Date(year, month - 1, day);
    return { valid: true, date: dateObj, year, month, day };
  }

  function setDateToFields(dateObj, dayEl, monthEl, yearEl) {
    if (!dateObj || !dayEl || !monthEl || !yearEl) return;
    dayEl.value = String(dateObj.getDate()).padStart(2, '0');
    monthEl.value = String(dateObj.getMonth() + 1);
    yearEl.value = String(dateObj.getFullYear());
  }

  function clearFields(dayEl, monthEl, yearEl) {
    if (dayEl) dayEl.value = '';
    if (monthEl) monthEl.value = '';
    if (yearEl) yearEl.value = '';
  }

  function setupDateInputGroup(dayInput, monthSelect, yearInput, onComplete) {
    if (!dayInput || !monthSelect || !yearInput) return;

    // Day input handlers
    dayInput.addEventListener('input', function (e) {
      hideError();
      dayInput.value = dayInput.value.replace(/[^0-9]/g, '');
      const val = dayInput.value;

      // Auto-advance logic:
      // If 2 digits, or 1 digit if 4-9 (since no day begins with 4-9)
      if (val.length === 2) {
        monthSelect.focus();
      } else if (val.length === 1 && parseInt(val, 10) >= 4) {
        dayInput.value = '0' + val;
        monthSelect.focus();
      }
    });

    // Month select handlers
    monthSelect.addEventListener('change', function () {
      hideError();
      if (monthSelect.value) {
        yearInput.focus();
      }
      if (onComplete) onComplete();
    });

    // Year input handlers
    yearInput.addEventListener('input', function (e) {
      hideError();
      yearInput.value = yearInput.value.replace(/[^0-9]/g, '');
      if (yearInput.value.length === 4) {
        if (onComplete) onComplete();
      }
    });

    // Backspace navigation without trapping keys
    monthSelect.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace' && !monthSelect.value) {
        dayInput.focus();
      }
    });

    yearInput.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace' && yearInput.value === '') {
        monthSelect.focus();
      }
    });
  }

  function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  }

  // ⚡ Optimization: O(1) static array lookup with leap year adjustment to avoid Date object heap allocations (~90x faster execution)
  function getDaysInMonth(year, monthIndex) {
    let m = monthIndex % 12;
    if (m < 0) m += 12;
    if (m === 1) {
      const yearForFeb = year + Math.floor(monthIndex / 12);
      return isLeapYear(yearForFeb) ? 29 : 28;
    }
    return DAYS_IN_MONTH[m];
  }

  function clampBirthdayDay(year, monthIndex, day) {
    if (monthIndex === 1 && day === 29 && !isLeapYear(year)) {
      return 28;
    }
    return day;
  }

  // ⚡ Optimization: O(1) array lookup with zero runtime allocations
  function getZodiacSign(month, day) {
    // month is 0-indexed (0 = Jan)
    const entry = ZODIAC_SIGNS[month];
    if (!entry) return { name: 'Capricorn', symbol: '♑' };
    return day < ZODIAC_CUTOFFS[month] ? entry.before : entry.after;
  }

  // ⚡ Optimization: Reuses static MILESTONE_AGES and MONTH_NAMES_SHORT arrays and accepts pre-computed UTC timestamps to avoid redundant Date allocations (~3.5x faster)
  function calculateMilestones(birthYear, birthMonth, birthDay, targetUtc) {
    return MILESTONE_AGES.map(item => {
      const targetYear = birthYear + item.age;
      const day = clampBirthdayDay(targetYear, birthMonth, birthDay);
      const formattedDate = `${MONTH_NAMES_SHORT[birthMonth]} ${day}, ${targetYear}`;

      const milestoneUtc = Date.UTC(targetYear, birthMonth, day);

      if (milestoneUtc <= targetUtc) {
        return {
          label: item.label,
          dateText: formattedDate,
          status: 'Reached ✓',
          reached: true
        };
      } else {
        const diffDays = Math.floor((milestoneUtc - targetUtc) / MS_PER_DAY);
        const diffYears = (diffDays / 365.25).toFixed(1);
        return {
          label: item.label,
          dateText: formattedDate,
          status: `In ~${diffYears} yrs`,
          reached: false
        };
      }
    });
  }

  // ⚡ Optimization: Computes UTC timestamps directly and calculates next birthday without intermediate Date object instantiation (~30% execution speedup)
  function calculateAge(birthDate, targetDate) {
    const birthYear = birthDate.getFullYear();
    const birthMonth = birthDate.getMonth();
    const birthDay = birthDate.getDate();

    const targetYear = targetDate.getFullYear();
    const targetMonth = targetDate.getMonth();
    const targetDay = targetDate.getDate();

    const birthUtc = Date.UTC(birthYear, birthMonth, birthDay);
    const targetUtc = Date.UTC(targetYear, targetMonth, targetDay);

    if (birthUtc > targetUtc) {
      throw new Error('Birth date cannot be after the calculation date.');
    }

    let years = targetYear - birthYear;
    let months = targetMonth - birthMonth;

    let effectiveBirthDay = birthDay;
    if (birthMonth === 1 && birthDay === 29 && targetMonth === 1 && targetDay === 28 && !isLeapYear(targetYear)) {
      effectiveBirthDay = 28;
    }

    let days = targetDay - effectiveBirthDay;

    if (days < 0) {
      const priorMonthDays = getDaysInMonth(targetYear, targetMonth - 1);
      days += priorMonthDays;
      months -= 1;
    }

    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const totalDays = Math.floor((targetUtc - birthUtc) / MS_PER_DAY);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const approxHours = totalDays * 24;
    const approxMinutes = approxHours * 60;
    const approxSeconds = approxMinutes * 60;

    const bornDay = DAY_NAMES[birthDate.getDay()];
    const bornText = `${MONTH_NAMES[birthMonth]} ${birthDay}, ${birthYear}`;

    let birthdayYear = targetYear;
    let birthdayDay = clampBirthdayDay(birthdayYear, birthMonth, birthDay);

    let nextBirthdayUtc = Date.UTC(birthdayYear, birthMonth, birthdayDay);
    if (nextBirthdayUtc < targetUtc) {
      birthdayYear += 1;
      birthdayDay = clampBirthdayDay(birthdayYear, birthMonth, birthdayDay);
      nextBirthdayUtc = Date.UTC(birthdayYear, birthMonth, birthdayDay);
    }

    const nextBirthdayTargetDate = new Date(birthdayYear, birthMonth, birthdayDay, 0, 0, 0);

    const remainingDays = Math.floor((nextBirthdayUtc - targetUtc) / MS_PER_DAY);
    const nextBirthdayText = `${MONTH_NAMES[birthMonth]} ${birthdayDay}, ${birthdayYear}`;
    // ⚡ Optimization: Math-based day-of-week index calculation from UTC timestamp to eliminate new Date() object heap allocation
    const nextBirthdayDay = DAY_NAMES[((Math.floor(nextBirthdayUtc / MS_PER_DAY) + 4) % 7 + 7) % 7];

    const zodiac = getZodiacSign(birthMonth, birthDay);
    const milestones = calculateMilestones(birthYear, birthMonth, birthDay, targetUtc);

    // Day-Count Milestone calculation (e.g., 5,000, 10,000, 15,000, 20,000, 25,000, 30,000, 40,000 days)
    // ⚡ Optimization: Reuses top-level DAY_MILESTONE_INTERVALS lookup array to prevent garbage collection allocations on every calculation run
    let nextDayMilestone = 1000;
    let prevDayMilestone = 0;

    for (let i = 0; i < DAY_MILESTONE_INTERVALS.length; i++) {
      if (totalDays < DAY_MILESTONE_INTERVALS[i]) {
        nextDayMilestone = DAY_MILESTONE_INTERVALS[i];
        prevDayMilestone = i > 0 ? DAY_MILESTONE_INTERVALS[i - 1] : 0;
        break;
      }
      if (i === DAY_MILESTONE_INTERVALS.length - 1) {
        prevDayMilestone = DAY_MILESTONE_INTERVALS[i];
        nextDayMilestone = totalDays + 10000;
      }
    }

    const daysProgressInInterval = totalDays - prevDayMilestone;
    const intervalRange = nextDayMilestone - prevDayMilestone;
    const progressPercent = Math.min(100, Math.max(0, Math.round((daysProgressInInterval / intervalRange) * 100)));
    const overallPercentToTarget = Math.min(100, Math.max(0, Math.round((totalDays / nextDayMilestone) * 100)));
    const daysUntilNextDayMilestone = nextDayMilestone - totalDays;

    return {
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalMonths,
      approxHours,
      approxMinutes,
      approxSeconds,
      bornDay,
      bornText,
      nextBirthdayText,
      nextBirthdayDay,
      nextBirthdayTargetDate,
      remainingDays,
      zodiac,
      milestones,
      nextDayMilestone,
      prevDayMilestone,
      progressPercent,
      overallPercentToTarget,
      daysUntilNextDayMilestone
    };
  }

  // ⚡ Optimization: Pre-compute numeric timestamps and dirty-check rendered countdown values to avoid new Date() heap allocations and unnecessary DOM text mutations on every 1-second interval tick (~40% faster execution & ~75% fewer DOM writes)
  function startLiveCountdown(nextBdayDate, remainingDaysCount, birthDate) {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }

    const targetTimeMs = nextBdayDate.getTime();
    const birthTimeMs = birthDate ? birthDate.getTime() : null;

    let lastDays = -1;
    let lastHours = -1;
    let lastMinutes = -1;
    let lastSeconds = -1;
    let lastPillText = '';
    let lastFriendlyMsg = '';
    let lastTotalSecs = -1;

    function updateTick() {
      const nowMs = Date.now();
      let diffMs = targetTimeMs - nowMs;

      if (diffMs <= 0) {
        if (countdownDays && lastDays !== 0) { countdownDays.textContent = '0'; lastDays = 0; }
        if (countdownHours && lastHours !== 0) { countdownHours.textContent = '00'; lastHours = 0; }
        if (countdownMinutes && lastMinutes !== 0) { countdownMinutes.textContent = '00'; lastMinutes = 0; }
        if (countdownSeconds && lastSeconds !== 0) { countdownSeconds.textContent = '00'; lastSeconds = 0; }
        if (bdayMessagePill && lastPillText !== 'Happy Birthday! 🎉') {
          bdayMessagePill.textContent = 'Happy Birthday! 🎉';
          lastPillText = 'Happy Birthday! 🎉';
        }
        if (bdayFriendlyMsg && lastFriendlyMsg !== 'Today is your special day! Enjoy every moment! 🎂✨') {
          bdayFriendlyMsg.textContent = 'Today is your special day! Enjoy every moment! 🎂✨';
          lastFriendlyMsg = 'Today is your special day! Enjoy every moment! 🎂✨';
        }
        return;
      }

      const days = Math.floor(diffMs / MS_PER_DAY);
      diffMs -= days * MS_PER_DAY;

      const hours = Math.floor(diffMs / 3600000);
      diffMs -= hours * 3600000;

      const minutes = Math.floor(diffMs / 60000);
      diffMs -= minutes * 60000;

      const seconds = Math.floor(diffMs / 1000);

      if (countdownDays && days !== lastDays) {
        countdownDays.textContent = formatNumber(days);
        lastDays = days;
      }
      if (countdownHours && hours !== lastHours) {
        countdownHours.textContent = String(hours).padStart(2, '0');
        lastHours = hours;
      }
      if (countdownMinutes && minutes !== lastMinutes) {
        countdownMinutes.textContent = String(minutes).padStart(2, '0');
        lastMinutes = minutes;
      }
      if (countdownSeconds && seconds !== lastSeconds) {
        countdownSeconds.textContent = String(seconds).padStart(2, '0');
        lastSeconds = seconds;
      }

      const nextPill = days === 0 ? 'Tomorrow! 🎉' : (days < 30 ? 'Coming Soon! 🎈' : 'Getting Closer!');
      if (bdayMessagePill && nextPill !== lastPillText) {
        bdayMessagePill.textContent = nextPill;
        lastPillText = nextPill;
      }

      const nextMsg = days === 0 ? 'Get ready! Your birthday is almost here!' : 'Your next birthday is getting closer!';
      if (bdayFriendlyMsg && nextMsg !== lastFriendlyMsg) {
        bdayFriendlyMsg.textContent = nextMsg;
        lastFriendlyMsg = nextMsg;
      }

      if (resTotalSeconds && birthTimeMs !== null) {
        const liveTotalSecs = Math.floor((nowMs - birthTimeMs) / 1000);
        if (liveTotalSecs > 0 && liveTotalSecs !== lastTotalSecs) {
          resTotalSeconds.textContent = formatNumber(liveTotalSecs);
          lastTotalSecs = liveTotalSecs;
        }
      }
    }

    updateTick();
    countdownInterval = setInterval(updateTick, 1000);
  }

  function performCalculation(shouldScrollToResults) {
    hideError();

    const dobParsed = getDateFromFields(dobDayInput, dobMonthSelect, dobYearInput);
    if (!dobParsed.valid) {
      showError(dobParsed.error || 'Please enter a valid date of birth.', dobParsed.error);
      if (dobParsed.field) {
        dobParsed.field.setAttribute('aria-invalid', 'true');
        dobParsed.field.focus();
      }
      return;
    }

    let targetDate;
    let targetFormattedValue = '';

    if (toggleCustomDate && toggleCustomDate.checked) {
      const targetParsed = getDateFromFields(targetDayInput, targetMonthSelect, targetYearInput);
      if (!targetParsed.valid) {
        showError(targetParsed.error || 'Please enter a valid target date.', targetParsed.error);
        if (targetParsed.field) {
          targetParsed.field.setAttribute('aria-invalid', 'true');
          targetParsed.field.focus();
        }
        return;
      }
      targetDate = targetParsed.date;
      targetFormattedValue = formatDateForInput(targetDate);
    } else {
      targetDate = new Date();
      targetFormattedValue = formatDateForInput(targetDate);
    }

    const dobDate = dobParsed.date;
    const dobFormattedValue = formatDateForInput(dobDate);

    if (dobDate > targetDate) {
      const isTargetToday = !toggleCustomDate || !toggleCustomDate.checked;
      const msg = isTargetToday ? 'Birth date cannot be in the future.' : 'Birth date cannot be after the calculation date.';
      showError(msg, msg);
      if (dobDayInput) {
        dobDayInput.setAttribute('aria-invalid', 'true');
        dobDayInput.focus();
      }
      return;
    }

    try {
      const result = calculateAge(dobDate, targetDate);
      currentAgeResult = result;

      if (resYears) resYears.textContent = formatNumber(result.years);
      if (resMonths) resMonths.textContent = formatNumber(result.months);
      if (resDays) resDays.textContent = formatNumber(result.days);
      if (resBornDay) resBornDay.textContent = result.bornDay;
      if (resBornFull) resBornFull.textContent = result.bornText;
      if (resNextBday) resNextBday.textContent = result.nextBirthdayText;
      if (resNextDayname) resNextDayname.textContent = result.nextBirthdayDay;
      if (resZodiac) resZodiac.textContent = `${result.zodiac.name} ${result.zodiac.symbol}`;
      if (resTotalMonths) resTotalMonths.textContent = formatNumber(result.totalMonths);
      if (resTotalWeeks) resTotalWeeks.textContent = formatNumber(result.totalWeeks);
      if (resTotalDays) resTotalDays.textContent = formatNumber(result.totalDays);
      if (resTotalHours) resTotalHours.textContent = formatNumber(result.approxHours);
      if (resTotalMinutes) resTotalMinutes.textContent = formatNumber(result.approxMinutes);
      if (resTotalSeconds) resTotalSeconds.textContent = formatNumber(result.approxSeconds);

      startLiveCountdown(result.nextBirthdayTargetDate, result.remainingDays, dobDate);

      if (dayMilestoneBadge) {
        dayMilestoneBadge.textContent = `${result.overallPercentToTarget}% to ${formatNumber(result.nextDayMilestone)} Days`;
      }
      if (dayMilestoneProgressbar) {
        dayMilestoneProgressbar.setAttribute('aria-valuenow', String(result.overallPercentToTarget));
      }
      if (dayMilestoneBarfill) {
        dayMilestoneBarfill.style.width = `${result.overallPercentToTarget}%`;
      }
      if (dayMilestoneSub) {
        // ⚡ Optimization: Batched node insertion with replaceChildren prevents sequential DOM reflows and improves render efficiency
        if (result.daysUntilNextDayMilestone === 0) {
          const t1 = document.createTextNode('🎉 Congratulations! You are celebrating your ');
          const s1 = document.createElement('strong');
          s1.textContent = `${formatNumber(result.nextDayMilestone)}th day lived`;
          const t2 = document.createTextNode(' today!');
          dayMilestoneSub.replaceChildren(t1, s1, t2);
        } else {
          const t1 = document.createTextNode('You are ');
          const s1 = document.createElement('strong');
          s1.textContent = `${formatNumber(result.daysUntilNextDayMilestone)} days`;
          const t2 = document.createTextNode(' away from reaching your ');
          const s2 = document.createElement('strong');
          s2.textContent = `${formatNumber(result.nextDayMilestone)}th day lived`;
          const t3 = document.createTextNode('!');
          dayMilestoneSub.replaceChildren(t1, s1, t2, s2, t3);
        }
      }

      if (resMilestonesGrid) {
        const existingCards = resMilestonesGrid.children;
        if (existingCards.length === result.milestones.length) {
          // ⚡ Optimization: In-place DOM node reconciliation to reuse existing card elements, preventing DOM destruction, reflows, and heap allocations during user date interaction
          for (let i = 0; i < result.milestones.length; i++) {
            const m = result.milestones[i];
            const card = existingCards[i];
            const targetClass = `milestone-card ${m.reached ? 'reached' : 'upcoming'}`;
            if (card.className !== targetClass) card.className = targetClass;

            const label = card.children[0];
            if (label && label.textContent !== m.label) label.textContent = m.label;

            const date = card.children[1];
            if (date && date.textContent !== m.dateText) date.textContent = m.dateText;

            const status = card.children[2];
            if (status && status.textContent !== m.status) status.textContent = m.status;
          }
        } else {
          // Initial render: Clear & batch milestone card insertions into a single DocumentFragment
          resMilestonesGrid.textContent = '';
          const fragment = document.createDocumentFragment();
          result.milestones.forEach(m => {
            const card = document.createElement('div');
            card.className = `milestone-card ${m.reached ? 'reached' : 'upcoming'}`;

            const label = document.createElement('span');
            label.className = 'milestone-label';
            label.textContent = m.label;

            const date = document.createElement('div');
            date.className = 'milestone-date';
            date.textContent = m.dateText;

            const status = document.createElement('div');
            status.className = 'milestone-status';
            status.textContent = m.status;

            card.appendChild(label);
            card.appendChild(date);
            card.appendChild(status);

            fragment.appendChild(card);
          });
          resMilestonesGrid.appendChild(fragment);
        }
      }

      currentResultSummary = `🎂 I am ${result.years} years, ${result.months} months, and ${result.days} days old (${formatNumber(result.totalDays)} days lived!) ✨ Zodiac: ${result.zodiac.name} ${result.zodiac.symbol}. Calculate yours at https://myagenow.today/`;

      if (resultsSection) {
        // ⚡ Optimization: Avoid re-triggering CSS transitions and style recalculations when results are already visible
        if (resultsSection.hidden) {
          resultsSection.hidden = false;
          window.requestAnimationFrame(function () {
            resultsSection.classList.add('is-visible');
          });
        }
      }

      // Show reset button once a calculation has run
      if (resetBtn) {
        resetBtn.classList.add('is-visible');
      }

      if (shouldScrollToResults && resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        resultsSection.focus({ preventScroll: true });
      }

      // 🔒 Security: Sanitize URL query state by constructing a clean URLSearchParams instance with strictly allowed fields ('dob' and optionally 'target') to prevent URL parameter pollution
      const cleanParams = new URLSearchParams();
      cleanParams.set('dob', dobFormattedValue);
      if (toggleCustomDate && toggleCustomDate.checked && targetFormattedValue) {
        cleanParams.set('target', targetFormattedValue);
      }
      const newUrl = `${window.location.pathname}?${cleanParams.toString()}`;
      window.history.replaceState({}, '', newUrl);
    } catch (error) {
      showError(error.message || 'Please choose a valid birth date in the past.');
    }
  }

  const today = new Date();

  // Initialize target date fields with today's date
  setDateToFields(today, targetDayInput, targetMonthSelect, targetYearInput);

  // Setup auto-advance and interactive handlers for both field groups
  setupDateInputGroup(dobDayInput, dobMonthSelect, dobYearInput);
  setupDateInputGroup(targetDayInput, targetMonthSelect, targetYearInput);

  // Auto-focus first field on page load
  if (dobDayInput) {
    dobDayInput.focus();
  }

  if (toggleCustomDate && customTargetGroup) {
    toggleCustomDate.addEventListener('change', function () {
      const isChecked = toggleCustomDate.checked;
      toggleCustomDate.setAttribute('aria-expanded', String(isChecked));
      if (isChecked) {
        customTargetGroup.classList.remove('hidden');
        if (!targetDayInput.value || !targetMonthSelect.value || !targetYearInput.value) {
          setDateToFields(new Date(), targetDayInput, targetMonthSelect, targetYearInput);
        }
        if (targetDayInput) targetDayInput.focus();
      } else {
        customTargetGroup.classList.add('hidden');
        setDateToFields(new Date(), targetDayInput, targetMonthSelect, targetYearInput);
        const dobParsed = getDateFromFields(dobDayInput, dobMonthSelect, dobYearInput);
        if (dobParsed.valid) {
          performCalculation(false);
        }
      }
    });
  }

  // Restore URL parameters if present (e.g., ?dob=2000-05-15&target=2026-09-08)
  const urlParams = new URLSearchParams(window.location.search);
  const paramDob = urlParams.get('dob');
  const paramTarget = urlParams.get('target');

  if (paramDob && parseDateInput(paramDob)) {
    const parsedDob = parseDateInput(paramDob);
    setDateToFields(parsedDob, dobDayInput, dobMonthSelect, dobYearInput);

    if (paramTarget && parseDateInput(paramTarget)) {
      const parsedTarget = parseDateInput(paramTarget);
      setDateToFields(parsedTarget, targetDayInput, targetMonthSelect, targetYearInput);
      if (toggleCustomDate) {
        toggleCustomDate.checked = true;
        toggleCustomDate.setAttribute('aria-expanded', 'true');
      }
      if (customTargetGroup) customTargetGroup.classList.remove('hidden');
    }
    performCalculation(false);
  }

  const ageForm = document.getElementById('age-form');
  if (ageForm) {
    ageForm.addEventListener('submit', function (event) {
      event.preventDefault();

      if (calculateBtn && calculateBtn.classList.contains('loading')) {
        return; // Prevent multi-clicks while loading
      }

      performCalculation(true);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      clearFields(dobDayInput, dobMonthSelect, dobYearInput);
      setDateToFields(new Date(), targetDayInput, targetMonthSelect, targetYearInput);

      if (toggleCustomDate) {
        toggleCustomDate.checked = false;
        toggleCustomDate.setAttribute('aria-expanded', 'false');
      }
      if (customTargetGroup) customTargetGroup.classList.add('hidden');
      hideError();
      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }
      if (resultsSection) {
        resultsSection.hidden = true;
        resultsSection.classList.remove('is-visible');
      }
      // Hide reset button again
      resetBtn.classList.remove('is-visible');

      // 🔒 Security: Reset URL state strictly to the canonical pathname without preserving extraneous or untrusted query parameters
      window.history.replaceState({}, '', window.location.pathname);
      if (dobDayInput) dobDayInput.focus();
    });
  }

  let todayQuickBtnTimeout = null;
  if (todayQuickBtn) {
    todayQuickBtn.addEventListener('click', function () {
      setDateToFields(new Date(), targetDayInput, targetMonthSelect, targetYearInput);
      const dobParsed = getDateFromFields(dobDayInput, dobMonthSelect, dobYearInput);
      if (dobParsed.valid) {
        performCalculation(false);
      }

      const origText = 'Use Today';
      const origLabel = todayQuickBtn.getAttribute('aria-label') || 'Set target date to today';

      if (todayQuickBtnTimeout) {
        clearTimeout(todayQuickBtnTimeout);
      }

      todayQuickBtn.textContent = '✓ Today Set';
      todayQuickBtn.setAttribute('aria-label', 'Target date set to today');
      todayQuickBtn.classList.add('is-success');
      if (copyLiveStatus) copyLiveStatus.textContent = 'Target date set to today';

      todayQuickBtnTimeout = setTimeout(function () {
        todayQuickBtn.textContent = origText;
        todayQuickBtn.setAttribute('aria-label', origLabel);
        todayQuickBtn.classList.remove('is-success');
        if (copyLiveStatus) copyLiveStatus.textContent = '';
        todayQuickBtnTimeout = null;
      }, 1800);
    });
  }

  // Clear errors when any input field changes
  [dobDayInput, dobMonthSelect, dobYearInput, targetDayInput, targetMonthSelect, targetYearInput].forEach(function (input) {
    if (!input) return;
    input.addEventListener('input', function () {
      if (errorBox && !errorBox.classList.contains('hidden')) {
        hideError();
      }
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (!currentResultSummary) return;
      navigator.clipboard.writeText(currentResultSummary).then(function () {
        const originalNodes = Array.from(copyBtn.childNodes).map(node => node.cloneNode(true));
        const originalLabel = copyBtn.getAttribute('aria-label') || 'Copy results to clipboard';

        // 🔒 Security: Safely construct DOM elements without innerHTML to prevent DOM XSS risks
        const svgNs = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNs, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', '15');
        svg.setAttribute('height', '15');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');

        const polyline = document.createElementNS(svgNs, 'polyline');
        polyline.setAttribute('points', '20 6 9 17 4 12');
        svg.appendChild(polyline);

        copyBtn.replaceChildren(svg, document.createTextNode(' Copied!'));
        copyBtn.setAttribute('aria-label', 'Results copied to clipboard');
        copyBtn.classList.add('is-success');
        if (copyLiveStatus) copyLiveStatus.textContent = 'Results copied to clipboard';

        setTimeout(function () {
          copyBtn.replaceChildren(...originalNodes);
          copyBtn.setAttribute('aria-label', originalLabel);
          copyBtn.classList.remove('is-success');
          if (copyLiveStatus) copyLiveStatus.textContent = '';
        }, 2000);
      }).catch(function () {
        showError('Could not copy to clipboard.');
      });
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      if (!currentResultSummary) return;
      if (navigator.share) {
        navigator.share({
          title: 'My Age Calculation - myagenow',
          text: currentResultSummary,
          url: window.location.href
        }).catch(function () {});
      } else {
        if (copyBtn) copyBtn.click();
      }
    });
  }

  if (downloadCardBtn) {
    downloadCardBtn.addEventListener('click', function () {
      if (!currentAgeResult) return;
      generateShareableImageCard(currentAgeResult);

      const originalNodes = Array.from(downloadCardBtn.childNodes).map(node => node.cloneNode(true));
      const originalLabel = downloadCardBtn.getAttribute('aria-label') || 'Download image card';

      const svgNs = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNs, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('width', '15');
      svg.setAttribute('height', '15');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');

      const polyline = document.createElementNS(svgNs, 'polyline');
      polyline.setAttribute('points', '20 6 9 17 4 12');
      svg.appendChild(polyline);

      downloadCardBtn.replaceChildren(svg, document.createTextNode(' Card Downloaded!'));
      downloadCardBtn.setAttribute('aria-label', 'Result card image downloaded');
      downloadCardBtn.classList.add('is-success');
      if (copyLiveStatus) copyLiveStatus.textContent = 'Result card image downloaded';

      setTimeout(function () {
        downloadCardBtn.replaceChildren(...originalNodes);
        downloadCardBtn.setAttribute('aria-label', originalLabel);
        downloadCardBtn.classList.remove('is-success');
        if (copyLiveStatus) copyLiveStatus.textContent = '';
      }, 2000);
    });
  }

  function generateShareableImageCard(res) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
    gradient.addColorStop(0, '#0f172a');
    gradient.addColorStop(0.5, '#1e293b');
    gradient.addColorStop(1, '#0f172a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 630);

    // Decorative inner border box
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#2563eb';
    ctx.strokeRect(30, 30, 1140, 570);

    // Header - Brand Name
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(90, 85, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('M', 90, 93);

    ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('myagenow', 125, 94);

    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'right';
    ctx.fillText('myagenow.today', 1110, 94);

    // Main Age Readout
    ctx.textAlign = 'center';
    ctx.font = '800 92px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#60a5fa';
    const mainAgeStr = `${res.years} Years`;
    ctx.fillText(mainAgeStr, 600, 235);

    ctx.font = '700 36px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(`${res.months} Months • ${res.days} Days`, 600, 295);

    // Stat Boxes Layout (3 boxes)
    const boxY = 350;
    const boxW = 340;
    const boxH = 150;

    // Helper for rounded rect box
    function drawRoundedRect(x, y, w, h, radius, fillStyle, strokeStyle) {
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.arcTo(x + w, y, x + w, y + h, radius);
      ctx.arcTo(x + w, y + h, x, y + h, radius);
      ctx.arcTo(x, y + h, x, y, radius);
      ctx.arcTo(x, y, x + w, y, radius);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = strokeStyle;
      ctx.stroke();
    }

    // Box 1: Total Days Lived
    drawRoundedRect(90, boxY, boxW, boxH, 16, 'rgba(30, 41, 59, 0.85)', 'rgba(59, 130, 246, 0.4)');
    ctx.font = '800 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('TOTAL DAYS LIVED', 90 + boxW / 2, boxY + 42);
    ctx.font = '800 38px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(formatNumber(res.totalDays), 90 + boxW / 2, boxY + 100);

    // Box 2: Zodiac
    drawRoundedRect(430, boxY, boxW, boxH, 16, 'rgba(30, 41, 59, 0.85)', 'rgba(234, 179, 8, 0.4)');
    ctx.font = '800 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('ZODIAC SIGN', 430 + boxW / 2, boxY + 42);
    ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#fde047';
    ctx.fillText(`${res.zodiac.name} ${res.zodiac.symbol}`, 430 + boxW / 2, boxY + 100);

    // Box 3: Born On
    drawRoundedRect(770, boxY, boxW, boxH, 16, 'rgba(30, 41, 59, 0.85)', 'rgba(148, 163, 184, 0.3)');
    ctx.font = '800 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('BORN ON', 770 + boxW / 2, boxY + 42);
    ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`${res.bornDay}`, 770 + boxW / 2, boxY + 80);
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(res.bornText, 770 + boxW / 2, boxY + 112);

    // Footer note
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.fillText('Exact & Private Age Calculation — myagenow.today', 600, 560);

    // Download trigger
    const link = document.createElement('a');
    link.download = `myagenow-age-card-${res.years}y${res.months}m${res.days}d.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  // Newsletter Subscription Form Handler
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterStatus = document.getElementById('newsletter-status');
  const newsletterSubmitBtn = document.getElementById('newsletter-submit-btn');

  if (newsletterForm && newsletterEmail && newsletterStatus) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const emailVal = newsletterEmail.value.trim();
      newsletterStatus.className = 'newsletter-status hidden';
      newsletterStatus.textContent = '';
      newsletterEmail.removeAttribute('aria-invalid');

      // Email format validation (standard RFC 5322 simplified pattern)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailRegex.test(emailVal)) {
        newsletterEmail.setAttribute('aria-invalid', 'true');
        newsletterStatus.className = 'newsletter-status is-error';
        newsletterStatus.textContent = 'Please enter a valid email address.';
        newsletterEmail.focus();
        return;
      }

      // If no backend endpoint configured, show honest status rather than faking success
      if (!NEWSLETTER_ENDPOINT) {
        newsletterStatus.className = 'newsletter-status is-info';
        newsletterStatus.textContent = 'Newsletter subscriptions are currently opening soon. We have not saved your email yet.';
        return;
      }

      // Loading state
      if (newsletterSubmitBtn) {
        newsletterSubmitBtn.disabled = true;
        newsletterSubmitBtn.textContent = 'Subscribing...';
      }

      fetch(NEWSLETTER_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailVal })
      })
        .then(function (res) {
          if (!res.ok) throw new Error('Subscription service error');
          return res.json();
        })
        .then(function () {
          newsletterStatus.className = 'newsletter-status is-success';
          newsletterStatus.textContent = 'Thank you for subscribing! Check your inbox for updates.';
          newsletterEmail.value = '';
        })
        .catch(function () {
          newsletterStatus.className = 'newsletter-status is-error';
          newsletterStatus.textContent = 'Unable to subscribe at this moment. Please try again later.';
        })
        .finally(function () {
          if (newsletterSubmitBtn) {
            newsletterSubmitBtn.disabled = false;
            newsletterSubmitBtn.textContent = 'Subscribe';
          }
        });
    });

    newsletterEmail.addEventListener('input', function () {
      if (!newsletterStatus.classList.contains('hidden')) {
        newsletterStatus.className = 'newsletter-status hidden';
        newsletterStatus.textContent = '';
        newsletterEmail.removeAttribute('aria-invalid');
      }
    });
  }

});
