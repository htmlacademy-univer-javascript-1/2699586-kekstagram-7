const checkStringLength = (string, maxLength) => string.length <= maxLength;

const isPalindrome = (string) => {
  const normalizedString = string.replaceAll(' ', '').toLowerCase();
  let reversedString = '';

  for (let i = normalizedString.length - 1; i >= 0; i--) {
    reversedString += normalizedString[i];
  }

  return normalizedString === reversedString;
};

const convertHoursToMinutes = (time) => {
  const [hours, minutes] = time.split(':');
  return parseInt(hours, 10) * 60 + parseInt(minutes, 10);
};

const checkMeetingTime = (workStart, workEnd, meetingStart, durationMeeting) => {
  const startWork = convertHoursToMinutes(workStart);
  const endWork = convertHoursToMinutes(workEnd);
  const startMeeting = convertHoursToMinutes(meetingStart);
  const endMeeting = startMeeting + durationMeeting;

  return startMeeting >= startWork && endMeeting <= endWork;
};

checkStringLength('проверяемая строка', 20);
isPalindrome('топот');
checkMeetingTime('08:00', '17:30', '14:00', 90);
