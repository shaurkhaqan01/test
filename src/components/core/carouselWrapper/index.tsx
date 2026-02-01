import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface CarouselWrapperProps<T> {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  getKey?: (item: T, index: number) => string | number;
  customClasses?: string;
}

export function CarouselWrapper<T>({
  data,
  renderItem,
  getKey,
  customClasses,
}: CarouselWrapperProps<T>) {
  return (
    <Carousel className={`relative overflow-visible`}>
      <CarouselContent className={`flex gap-0 ${customClasses}`}>
        {data.map((item, index) => {
          return (
            <CarouselItem
              key={getKey ? getKey(item, index) : index}
              className={`${getResponsiveBasis(data.length)} flex-shrink-0 `}
            >
              {renderItem(item, index)}
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <CarouselPrevious className="!left-[-10px] !top-1/2 !-translate-y-1/2 z-50 text-black border shadow-md hover:bg-purple-700" />
      <CarouselNext className="!right-[-10px] !top-1/2 !-translate-y-1/2 z-50 text-black border shadow-md" />
    </Carousel>
  );
}

const getResponsiveBasis = (len: number) => {
  const base = "basis-full sm:basis-full";
  const md = len >= 2 ? "md:basis-1/2" : "md:basis-full";
  const lg =
    len >= 3 ? "lg:basis-1/3" : len === 2 ? "lg:basis-1/2" : "lg:basis-full";
  return `${base} ${md} ${lg}`;
};
