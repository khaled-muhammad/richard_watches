import { Circle } from "lucide-react"
import { motion } from "framer-motion"
import { useFilters } from '../../contexts/FilterContext'

const FunctionsRegulator = () => {
    const { filters, setFilter } = useFilters();
    const activeReg = filters.functions || 2; // Default to 2 (dual dial)

    const handleRegulatorClick = (index) => {
        // Index 0 = 2 dials, Index 1 = 3 dials, Index 2 = 1 dial
        const functionsMap = { 0: 2, 1: 3, 2: 1 };
        setFilter('functions', functionsMap[index]);
    };

    // Map functions count back to regulator index
    const getActiveIndex = () => {
        const indexMap = { 2: 0, 3: 1, 1: 2 };
        return indexMap[activeReg] ?? 0;
    };

    return (
        <div className="content d-flex gap-2">
            <div>
                <p className="titler">Functions <span style={{ color: "#D3976D" }}>Regulator</span></p>
                <div className="regs d-flex gap-2 flex-wrap align-items-center">
                    {[0, 1, 2].map((index) => {
                        const isActive = getActiveIndex() === index;
                        const isRegulator1 = index === 1;
                        const layoutClasses = isRegulator1
                            ? "d-flex flex-row gap-1 justify-content-center align-items-start pt-1"
                            : "d-flex flex-column gap-1 align-items-center justify-content-center";

                        return (
                            <motion.div
                                key={index}
                                className={`regulator ${isActive ? "active-regulator" : ""} ${layoutClasses}`}
                                onClick={() => handleRegulatorClick(index)}
                                style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                animate={{
                                    backgroundColor: isActive ? "#D3976D" : "#4B484D",
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                {index === 0 && (
                                    <>
                                        <Circle width={15} height={15} color="black" />
                                        <Circle width={15} height={15} color="black" />
                                    </>
                                )}
                                {index === 1 && (
                                    <>
                                        <Circle width={15} height={15} fill={isActive ? "black" : "#646068"} color="transparent" />
                                        <Circle width={15} height={15} fill={isActive ? "black" : "#646068"} color="transparent" />
                                        <Circle width={15} height={15} fill={isActive ? "black" : "#646068"} color="transparent" className="position-absolute" style={{ bottom: 1 }} />
                                    </>
                                )}
                                {index === 2 && (
                                    <Circle width={15} height={15} fill={isActive ? "black" : "#646068"} color="transparent" />
                                )}
                            </motion.div>
                        )
                    })}

                    <div className="special-options d-flex gap-3 align-items-center mt-md-0 mt-3 ms-md-3 ms-0">
                        <div
                            onClick={() => setFilter('specialFeatures', !filters.specialFeatures)}
                            style={{
                                cursor: 'pointer',
                                width: '40px',
                                height: '20px',
                                backgroundColor: filters.specialFeatures ? '#D3976D' : '#4B484D',
                                borderRadius: '20px',
                                padding: '2px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: filters.specialFeatures ? 'flex-end' : 'flex-start'
                            }}
                        >
                            <motion.div
                                layout
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                style={{
                                    width: '16px',
                                    height: '16px',
                                    backgroundColor: 'white',
                                    borderRadius: '50%'
                                }}
                            />
                        </div>
                        <select name="" id="" className="smart-select">
                            <option value="none">Special Features</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FunctionsRegulator
