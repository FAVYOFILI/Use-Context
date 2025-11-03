export interface CardProps {
    category: string,
    image: string,
    description: string,
    price: string,
    title: string
}


const Card: React.FC<CardProps> = ({title, category, description, price, image}) => {
  

    return (
      <div className=" w-[100%] bg-white flex-col justify-center items-center">
        <div className="h-[400px] w-[300px] bg-black flex-col justify-center items-center rounded-2xl ">
          <img src={image} alt="" className="h-[200px] w-full" />
          <div className=" w-[300px] flex flex-col justify-center items-center text-white">
            <div className=" flex justify-center items-center text-white ">
              {title}
            </div>
            <div className="h-[60px] w-[100px] text-white flex justify-center items-center ">
              {description}
            </div>
            <div className="flex gap-6 ">
              <div className=" w-[50px] bg-amber-500 flex justify-center items-center">
                {category}
              </div>
              <div className="w-[50px] bg-amber-500 flex justify-center items-center">
                {price}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

export default Card