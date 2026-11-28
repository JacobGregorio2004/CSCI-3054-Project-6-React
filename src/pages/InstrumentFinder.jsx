import { useState, useEffect } from 'react';
import { ref, get } from 'firebase/database';
import { database } from '../firebase-config';
import InstrumentCard from '../components/InstrumentCard';
import InstrumentDetails from '../components/InstrumentDetails';

function InstrumentFinder({ onHeadingChange }) {
    const [instrumentData, setInstrumentData] = useState(null);
    const [selectedFamily, setSelectedFamily] = useState(null);
    const [selectedInstrument, setSelectedInstrument] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    //get instrument information from Firebase
    useEffect(() => {
        let isActive = true;

        async function loadInstrumentData() {
            try {
                const dataReference = ref(database, 'instrumentData');
                const snapshot = await get(dataReference);

                if(!snapshot.exists()) {
                    throw new Error('No instrument data found.');
                }

                if (isActive) {
                    setInstrumentData(snapshot.val());
                }
            } catch (error) {
                if (isActive) {
                    setErrorMessage(error.message);
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        }

        loadInstrumentData();

        return () => {
            isActive = false;
        };
    }, []);

    //get currently selected family and instrument
    const family = selectedFamily
        ? instrumentData?.types?.[selectedFamily]
        : null;
    
    const instrument = family && selectedInstrument
        ? family.instruments?.[selectedInstrument]
        : null;
    
    useEffect(() => {
        if (!instrumentData) {
            return;
        }

        if (instrument) {
            onHeadingChange({
                title: instrument.title,
                subtitle: instrument.pronunciation,
                isPronunciation: true
            });
        } else if (family) {
            onHeadingChange({
                title: family.title,
                subtitle: family.subheading
            });
        } else {
            onHeadingChange({
                title: instrumentData.title || 'Instrument Index',
                subtitle: instrumentData.subheading ||
                    'What type of instrument would you like to play?'
            });
        }
    }, [instrumentData, family, instrument, onHeadingChange]);
    
    //returning to the previous selection
    function handleBack() {
        if (selectedInstrument) {
            setSelectedInstrument(null);
        } else {
            setSelectedFamily(null);
        }
    }

    if (loading) {
        return <p role="status">Loading instrument information...</p>;
    }

    if (errorMessage) {
        return (
            <p role="alert">
                Unable to load instrument information: {errorMessage}
            </p>
        );
    }

    return(
        <>
            <div
                id="instrumentChoices"
                className={instrument ? 'instrument-details' : 'instrument-grid'}
            >
                {instrument ? (
                    <InstrumentDetails instrument={instrument} />
                ) : family ? (
                    Object.entries(family.instruments).map(([key, item]) => (
                        <InstrumentCard
                            key={key}
                            title={item.title}
                            image={item.cardImage}
                            onSelect={() => setSelectedInstrument(key)}
                        />
                    ))
                ) : (
                    Object.entries(instrumentData.types).map(([key, type]) => (
                        <InstrumentCard
                            key={key}
                            title={type.title}
                            image={type.image}
                            onSelect={() => setSelectedFamily(key)}
                        />
                    ))
                )}
            </div>

            {family && (
                <button
                    type="button"
                    className="back-button"
                    onClick={handleBack}
                >
                    Back
                </button>
            )}
        </>
    );
}

export default InstrumentFinder;