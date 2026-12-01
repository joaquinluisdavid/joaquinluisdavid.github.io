import { useEffect, useState } from 'react';

/** Minutes the given time zone is ahead of UTC at `date`. */
export function zoneOffsetMinutes(timeZone: string, date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((part) => part.type === type)?.value);
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
  return Math.round((asUtc - (date.getTime() - date.getMilliseconds())) / 60_000);
}

/** "3h ahead of you", "1h 30m behind you", or "same time as you". */
export function describeOffset(minutes: number) {
  if (minutes === 0) return 'same time as you';
  const abs = Math.abs(minutes);
  const hours = Math.floor(abs / 60);
  const rest = abs % 60;
  const span = [hours ? `${hours}h` : '', rest ? `${rest}m` : ''].filter(Boolean).join(' ');
  return `${span} ${minutes > 0 ? 'ahead of' : 'behind'} you`;
}

function snapshot(timeZone: string) {
  const now = new Date();
  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(now);
  const offset = zoneOffsetMinutes(timeZone, now);
  return {
    time,
    /** Valid `<time datetime>` value, e.g. "21:29+08:00". */
    dateTime: `${time}${offset < 0 ? '-' : '+'}${String(Math.floor(Math.abs(offset) / 60)).padStart(2, '0')}:${String(Math.abs(offset) % 60).padStart(2, '0')}`,
    relative: describeOffset(offset + now.getTimezoneOffset()),
  };
}

/** Wall-clock time (HH:MM) in an IANA time zone, updated on each minute boundary. */
export function useLocalTime(timeZone: string) {
  const [state, setState] = useState(() => snapshot(timeZone));

  useEffect(() => {
    let timeout: number;
    const schedule = () => {
      timeout = window.setTimeout(() => {
        setState(snapshot(timeZone));
        schedule();
      }, 60_000 - (Date.now() % 60_000) + 50);
    };
    schedule();
    return () => window.clearTimeout(timeout);
  }, [timeZone]);

  return state;
}
