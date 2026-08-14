import React from "react";
import UploadBox from "../components/UploadBox";
import ResultCard from "../components/ResultCard";
import LoadingScreen from "../components/LoadingScreen";
import "../styles/Animations.css";
import { motion } from "framer-motion";
function Analyze({
file,
setFile,
uploadFile,
loading,
result,
}) {
return (
<motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
>
    <UploadBox
    file={file}
    setFile={setFile}
    uploadFile={uploadFile}
    loading={loading}
    />

{loading ? (
<LoadingScreen />
) : (
result && <ResultCard result={result} />
)}
</motion.div>
);
}

export default Analyze;