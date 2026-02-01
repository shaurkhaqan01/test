interface DashboardListProps {
  name: string;
  records: {
    name: string;
    value: string;
  }[];
}
const DashboardList = ({ name, records }: DashboardListProps) => {
  return (
    // <div
    //   style={{
    //     width: "100%",
    //     height: "100%",
    //     paddingLeft: 24,
    //     paddingRight: 24,
    //     paddingTop: 27,
    //     paddingBottom: 27,
    //     background: "rgba(255, 255, 255, 0.05)",
    //     borderRadius: 12,
    //     outline: "1px rgba(0, 0, 0, 0.25) solid",
    //     outlineOffset: "-1px",
    //     flexDirection: "column",
    //     justifyContent: "flex-start",
    //     alignItems: "flex-start",
    //     gap: 20,
    //     display: "inline-flex",
    //   }}
    // >
    //   <div
    //     style={{
    //       color: "#7B83EB",
    //       fontSize: 16,
    //       fontFamily: "Outfit",
    //       fontWeight: "600",
    //       wordWrap: "break-word",
    //       textShadow: "0px -1px 33px rgba(123, 131, 235, 0.75)",
    //     }}
    //   >
    //     {name}
    //   </div>
    //   <div
    //     style={{
    //       alignSelf: "stretch",
    //       flexDirection: "column",
    //       justifyContent: "flex-start",
    //       alignItems: "flex-start",
    //       display: "flex",
    //     }}
    //   >
    //     {records.map((record, index) => (
    //       <div
    //         key={index}
    //         style={{
    //           alignSelf: "stretch",
    //           paddingTop: 16,
    //           paddingBottom: 16,
    //           borderBottom: "1px rgba(171, 255, 47, 0.10) solid",
    //           justifyContent: "space-between",
    //           alignItems: "center",
    //           display: "inline-flex",
    //         }}
    //       >
    //         <div
    //           style={{
    //             width: 104,

    //             color: "white",
    //             fontSize: 14,
    //             fontFamily: "Outfit",
    //             fontWeight: "300",
    //             wordWrap: "break-word",
    //           }}
    //         >
    //           {record.value}
    //         </div>
    //         <div
    //           style={{
    //             color: "white",
    //             fontSize: 14,
    //             fontFamily: "Outfit",
    //             fontWeight: "300",
    //             wordWrap: "break-word",
    //           }}
    //         >
    //           {record.name}
    //         </div>
    //       </div>
    //     ))}
    //   </div>
    // </div>
    <div className="w-full self-stretch px-6 py-7  rounded-xl  outline-1 outline-offset-[-1px] outline-lime-400/20 backdrop-blur-xl inline-flex flex-col justify-start items-start gap-5">
      <div className="justify-start text-indigo-400 text-base font-semibold font-['Outfit'] [text-shadow:_0px_-1px_33px_rgb(123_131_235_/_0.75)]">
        {name}
      </div>
      <div className="self-stretch flex flex-col justify-start items-start">
        {records.map((record, index) => (
          <div
            key={index}
            className="self-stretch py-4 border-b border-lime-400/10 inline-flex justify-between items-center"
          >
            <div className="w-24 justify-start text-white text-sm font-light font-['Outfit']">
              {record.value}
            </div>
            <div className="justify-start text-white text-sm font-light font-['Outfit']">
              {record.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardList;
