import { Day } from '../types/tutoring';

export function formatTime12h(time24: string): string{
    const [rawHour, rawMinute] = time24.split(':');
    const hour = Number(rawHour);
    const minute = Number(rawMinute);
    if(Number.isNaN(hour)|| Number.isNaN(minute)){
        return time24;
    }
    const period = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 === 0 ? 12:hour%12;
    return `${hour12}:${String(minute).padStart(2, '0')} ${period}`;
}

export function formatScheduleLabel(day:Day, startTime: string): string{
    return `${day} ${formatTime12h(startTime)}`;
}