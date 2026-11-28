function InstrumentCard({ title, image, onSelect}) {
    return (
        <button
            type="button"
            className="instrument-option"
            onClick={onSelect}
        >
        <img
            className="img-standard"
            src={`${import.meta.env.BASE_URL}${image}`}
            alt={title}
        />

        <span className="text-link-format">
            {title}
        </span>
        </button>
    );
}

export default InstrumentCard;