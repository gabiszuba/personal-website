export function DateTime() {
  const todayDate = new Date();
  const today = new Date().getDate();
  const year = new Date().getFullYear();
  const month = new Date().getMonth();
  const monthName = todayDate.toLocaleString('default', { month: 'long' });
  const getDaysInMonth = (year: number, month: number) => new Date(year, month, 0).getDate()
  const days = getDaysInMonth(year, month + 1)
  const dayNames = ["M", "Tu", "W", "Th", "F", "Sa", "Su"]
  const getMonthStart = (year: number, month: number) => new Date(year, month, 1).getDay()
  const monthStart = getMonthStart(year, new Date().getMonth())

  return (
    <div className="window w-full">
      <div className="title-bar">
        <div className="title-bar-text">Date/Time Properties</div>
        <div className="title-bar-controls">
          <button aria-label="Minimize" />
          <button aria-label="Maximize" />
          <button aria-label="Close" />
        </div>
      </div>

      <div className="window-body text-black">
        <p className="text-[13px]">{monthName} {year.toString()}</p>

        <div className="sunken-panel p-1">
          <div className="grid grid-cols-7 text-center font-bold text-[var(--calendar-text)]">
            {dayNames.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 text-center text-black">
            {Array.from({ length: 35 }, (_, i) => i + 1).map((day, index) =>
              index >= monthStart && index < days ? (
                <div className={day === today ? "bg-[var(--calendar-active)] text-[var(--ink-light)]" : ""} key={index}>
                  {day}
                </div>
              ) : <div key={index}> </div>
            )}
          </div>
        </div>

        <div className="status-bar mt-4">
          <p className="status-bar-field text-black">
            Current time zone: {new Date().toLocaleDateString(undefined, { day: '2-digit', timeZoneName: 'long' }).substring(4)}
          </p>
        </div>
      </div>
    </div>
  )
}
