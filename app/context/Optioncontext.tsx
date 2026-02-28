"use client"
import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { getAllOptions, initializeDefaultOptions } from "../action/options/action";

// Define types
export type Options = {
  department: string[];
  hazard: string[];
  observation_type: string[];
};

type OptionsContextType = {
  options: Options[];
  updateOptions: (key: keyof Options, value: string[]) => void;
  loading: boolean;
};

const OptionsContext = createContext<OptionsContextType | undefined>(undefined);

type OptionsProviderProps = {
  children: ReactNode;
};

const DEFAULT_OPTIONS: Options[] = [
  {
    department: ["Production", "Safety", "HR", "IT"],
    hazard: ["Slip", "Fire", "Chemical", "Electrical"],
    observation_type: ["safety_round", "Gemba round", "safety_inspection"],
  }
];

// Provider component
export const OptionsProvider = ({ children }: OptionsProviderProps) => {
  const [options, setOptions] = useState<Options[]>(DEFAULT_OPTIONS);
  const [loading, setLoading] = useState(true);

  // Load options from database on mount
  useEffect(() => {
    const loadOptions = async () => {
      try {
        // Initialize default options if needed
        await initializeDefaultOptions();
        
        // Fetch all options from database
        const dbOptions = await getAllOptions();
        setOptions([dbOptions as Options]);
      } catch (error) {
        console.error("Error loading options from database:", error);
        setOptions(DEFAULT_OPTIONS);
      } finally {
        setLoading(false);
      }
    };

    loadOptions();
  }, []);

  const updateOptions = (key: keyof Options, value: string[]) => {
    setOptions((prev) =>
      prev.map((item, index) =>
        index === 0 ? { ...item, [key]: value } : item
      )
    );
  };

  return (
    <OptionsContext.Provider value={{ options, updateOptions, loading }}>
      {!loading ? children : <div className="p-8 text-center">Loading options...</div>}
    </OptionsContext.Provider>
  );
};

// Custom hook
export const useOptions = (): OptionsContextType => {
  const context = useContext(OptionsContext);
  if (!context) {
    throw new Error("useOptions must be used within an OptionsProvider");
  }
  return context;
};
