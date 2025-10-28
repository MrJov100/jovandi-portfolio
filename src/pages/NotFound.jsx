import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { StarBackground } from "@/components/StarBackground";

export const NotFound = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-background text-center text-foreground overflow-hidden px-4">
      {/* Star Background */}
      <StarBackground />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 flex flex-col items-center space-y-6"
      >
        {/* Warning Icon */}
        <div className="p-6 rounded-full bg-destructive/10 backdrop-blur-sm">
          <AlertTriangle className="w-12 h-12 text-destructive" />
        </div>

        {/* Title */}
        <h1 className="text-6xl font-bold tracking-tight">404</h1>
        <p className="text-lg text-muted-foreground max-w-md">
          Oops! The page you’re looking for doesn’t exist or has been moved.
        </p>

        {/* Back Button */}
        <Link
          to="/"
          className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
        >
          Go Back Home
        </Link>
      </motion.div>
    </div>
  );
};
