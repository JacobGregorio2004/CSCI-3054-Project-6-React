function InstrumentDetails({ instrument }) {
    return (
        <>
            <h2 className="subheading-format">
                Description:
            </h2>

            <p className="paragraph-box">
                {instrument.description}
            </p>

            <img
                className="img-instrument-pages"
                src={`${import.meta.env.BASE_URL}${instrument.descriptionImage}`}
                alt={instrument.title}
            />

            <h2 className="subheading-format">
                How to play the {instrument.howToPlayHeader}:
            </h2>

            <p className="paragraph-box">
                {instrument.howToPlay}
            </p>

            <img
                className="img-instrument-pages"
                src={`${import.meta.env.BASE_URL}${instrument.howToPlayImage}`}
                alt={`${instrument.title} being played`}
            />
        </>
    );
}

export default InstrumentDetails;