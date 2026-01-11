import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const FeaturedGroup = ({ title, children }) => {
    return (
        <div className="featured-group my-4">
            <div className="group-top d-flex mb-3">
                <h1 className="title fw-normal mb-0">
                    {title}
                </h1>
                <div className="time-styler">
                    {Array.from({ length: 4 }, (_, i) => i).map((i) => (
                        <motion.div
                            key={`t1-${i}`}
                            className="time-tile"
                            initial={{ opacity: 0.3 }}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                        />
                    ))}
                    <span>01</span>
                    {Array.from({ length: 4 }, (_, i) => i).map((i) => (
                        <motion.div
                            key={`t2-${i}`}
                            className="time-tile"
                            initial={{ opacity: 0.3 }}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.8 + i * 0.2 }}
                        />
                    ))}
                    <span>02</span>
                    {Array.from({ length: 4 }, (_, i) => i).map((i) => (
                        <motion.div
                            key={`t3-${i}`}
                            className="time-tile"
                            initial={{ opacity: 0.3 }}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 1.6 + i * 0.2 }}
                        />
                    ))}
                    <span>03</span>
                    {Array.from({ length: 4 }, (_, i) => i).map((i) => (
                        <motion.div
                            key={`t4-${i}`}
                            className="time-tile"
                            initial={{ opacity: 0.3 }}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 2.4 + i * 0.2 }}
                        />
                    ))}
                    <span>04</span>
                    {Array.from({ length: 4 }, (_, i) => i).map((i) => (
                        <motion.div
                            key={`t5-${i}`}
                            className="time-tile"
                            initial={{ opacity: 0.3 }}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 3.2 + i * 0.2 }}
                        />
                    ))}
                </div>
            </div>

            <div className="featured-scroll-container mt-4">
                <div className="featured-scroll-track d-flex">
                    {children}
                </div>
            </div>

            <div className="text-center mt-3">
                <button className="btn-link-premium mx-auto" style={{ opacity: 0.7 }}>
                    Show More <ArrowRight size={16} />
                </button>
            </div>
        </div>
    )
}

export default FeaturedGroup
