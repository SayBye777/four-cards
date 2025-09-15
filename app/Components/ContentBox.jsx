import Image from "next/image";

export default function ContentBox ({border, headline, content, svg}){
    return (
        <articl className={`px-6 flex flex-col shadow-xl border-t-4 border-${border} mx-auto space-y-6 w-[350px] h-[250px] rounded-lg`}>
            <h1 className="my-4 font-bold text-2xl text-h1grey">{headline}</h1>
            <p className="text-pgrey">{content}</p>
            <div className="py-6 flex justify-end">
                <Image
                    src={svg}
                    width={50}
                    height={40}
                    alt="icon"                    
                />
            </div>

        </articl>
    )
}