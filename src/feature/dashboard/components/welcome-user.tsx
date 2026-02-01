interface WelcomeUserProps {
  name: string;
}

const WelcomeUser = ({ name }: WelcomeUserProps) => {
  return (
    <div className="inline-flex flex-col justify-start items-start gap-2">
      <div className="self-stretch justify-start text-indigo-400 text-2xl font-normal">
        Welcome!
      </div>
      <div className="justify-start text-white text-3xl font-bold">{name}</div>
    </div>
  );
};

export default WelcomeUser;
