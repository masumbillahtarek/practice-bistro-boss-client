

const SectionTitle = ({heading,subHeading}) => {
    return (
        <div className="text-center w-[600px] mx-auto mt-4">
            <h2 className="text-2xl text-[#D99904]">----{subHeading}----</h2>
            <h3 className="text-4xl text-black border-y-4 py-4 my-4">{heading}</h3>
        </div>
    );
};

export default SectionTitle;