const TrainCard = ({ train }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-lg font-semibold text-slate-900">{train.trainName}</p>
        <p className="text-sm text-slate-500">Train {train.trainNumber}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-primary-600">{train.duration}</p>
        <p className="text-xs text-slate-400">Duration</p>
      </div>
    </div>

    <div className="mt-4 grid gap-3 text-sm text-slate-700 md:grid-cols-3">
      <div>
        <p className="font-semibold">Departure</p>
        <p>{train.departureTime}</p>
        <p className="text-xs text-slate-400">{train.source}</p>
      </div>
      <div>
        <p className="font-semibold">Arrival</p>
        <p>{train.arrivalTime}</p>
        <p className="text-xs text-slate-400">{train.destination}</p>
      </div>
      <div>
        <p className="font-semibold">Runs On</p>
        <p className="text-xs text-slate-500">
          {train.daysOfRun?.length ? train.daysOfRun.join(", ") : "Daily"}
        </p>
      </div>
    </div>

    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {train.classes.map((coach) => (
        <div
          key={coach.code}
          className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-800">
              {coach.code} · {coach.name}
            </p>
            <p className="text-sm font-semibold text-primary-600">₹{coach.fare}</p>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Seats Available: {coach.seatsAvailable}
          </p>
        </div>
      ))}
    </div>
  </div>
);

export default TrainCard;
