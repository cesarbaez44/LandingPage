interface props {
  name: string;
  role: string;
  image: string;
  quote: string;
}

export const TestimonialCard = ({ name, image, quote, role }: props) => {
  return (
    <div className="bg-Navy-850 rounded-sm p-6" key={name}>
      <blockquote className="text-[12px] mb-4">{quote}</blockquote>
      <div className="flex gap-2 items-center">
        <img className="size-6 rounded-full" src={image} alt={name} />
        <div>
          <h3 className="font-bold text-[.75rem]">{name}</h3>
          <p className="text-[7px]">{role}</p>
        </div>
      </div>
    </div>
  );
};
