/* eslint-disable @typescript-eslint/no-explicit-any */
interface GenericListProps {
  name: string;
  records: Record<string, any>[];
}

const GenericList = ({ name, records }: GenericListProps) => {
  const allKeys = Array.from(
    new Set(records.flatMap((record) => Object.keys(record)))
  );

  const columns: number = records[0] ? Object.keys(records[0]).length : 0;

  return (
    <div className="w-full self-stretch px-6 py-7 rounded-xl outline-1 outline-offset-[-1px] outline-lime-400/20 backdrop-blur-xl inline-flex flex-col justify-start items-start gap-5 h-full">
      <div className="justify-start text-indigo-400 text-base font-semibold font-['Outfit'] [text-shadow:_0px_-1px_33px_rgb(123_131_235_/_0.75)]">
        {name}
      </div>

      <div className="self-stretch flex flex-col justify-start items-start">
        {records.map((record, index) => (
          <div
            key={index}
            className="self-stretch py-4 border-b border-lime-400/10 inline-flex justify-between items-center gap-2"
          >
            {allKeys.map((key) => (
              <span
                key={key}
                className={`text-white text-sm font-light font-['Outfit']  text-left truncate ${
                  columns > 2 ? "flex-1" : " "
                }`}
              >
                {record[key] ?? "-"}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GenericList;
