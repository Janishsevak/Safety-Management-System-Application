"use server";

import { db } from "../../config/db";
import { safetyObservationOptions } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export type OptionField = "department" | "hazard" | "observation_type";

// Fetch all options for a specific field
export async function getOptionsByField(field: OptionField) {
  try {
    const options = await db
      .select({ id: safetyObservationOptions.id, value: safetyObservationOptions.value })
      .from(safetyObservationOptions)
      .where(
        and(
          eq(safetyObservationOptions.field, field),
          eq(safetyObservationOptions.isActive, true)
        )
      );
    return options.map(opt => opt.value);
  } catch (error) {
    console.error(`Error fetching options for ${field}:`, error);
    return [];
  }
}

// Fetch all options grouped by field
export async function getAllOptions() {
  try {
    const allOptions = await db
      .select()
      .from(safetyObservationOptions)
      .where(eq(safetyObservationOptions.isActive, true));

    const grouped: Record<OptionField, string[]> = {
      department: [],
      hazard: [],
      observation_type: [],
    };

    allOptions.forEach(opt => {
      const field = opt.field as OptionField;
      if (grouped[field]) {
        grouped[field].push(opt.value);
      }
    });

    return grouped;
  } catch (error) {
    console.error("Error fetching all options:", error);
    return { department: [], hazard: [], observation_type: [] };
  }
}

// Add a new option
export async function addOption(field: OptionField, value: string) {
  try {
    if (!value.trim()) {
      throw new Error("Option value cannot be empty");
    }

    // Check if option already exists
    const existing = await db
      .select()
      .from(safetyObservationOptions)
      .where(
        and(
          eq(safetyObservationOptions.field, field),
          eq(safetyObservationOptions.value, value.trim())
        )
      );

    if (existing.length > 0) {
      throw new Error("This option already exists");
    }

    await db.insert(safetyObservationOptions).values({
      field,
      value: value.trim(),
      isActive: true,
    });

    return { success: true, message: "Option added successfully" };
  } catch (error: any) {
    console.error("Error adding option:", error);
    throw new Error(error.message || "Error adding option");
  }
}

// Edit an option
export async function updateOption(id: number, newValue: string) {
  try {
    if (!newValue.trim()) {
      throw new Error("Option value cannot be empty");
    }

    await db
      .update(safetyObservationOptions)
      .set({ value: newValue.trim() })
      .where(eq(safetyObservationOptions.id, id));

    return { success: true, message: "Option updated successfully" };
  } catch (error: any) {
    console.error("Error updating option:", error);
    throw new Error(error.message || "Error updating option");
  }
}

// Delete an option (soft delete - mark as inactive)
export async function deleteOption(id: number) {
  try {
    await db
      .update(safetyObservationOptions)
      .set({ isActive: false })
      .where(eq(safetyObservationOptions.id, id));

    return { success: true, message: "Option deleted successfully" };
  } catch (error: any) {
    console.error("Error deleting option:", error);
    throw new Error(error.message || "Error deleting option");
  }
}

// Delete option by field and value
export async function deleteOptionByValue(field: OptionField, value: string) {
  try {
    await db
      .update(safetyObservationOptions)
      .set({ isActive: false })
      .where(
        and(
          eq(safetyObservationOptions.field, field),
          eq(safetyObservationOptions.value, value)
        )
      );

    return { success: true, message: "Option deleted successfully" };
  } catch (error: any) {
    console.error("Error deleting option:", error);
    throw new Error(error.message || "Error deleting option");
  }
}

// Update option by field and old value
export async function updateOptionByValue(
  field: OptionField,
  oldValue: string,
  newValue: string
) {
  try {
    if (!newValue.trim()) {
      throw new Error("Option value cannot be empty");
    }

    await db
      .update(safetyObservationOptions)
      .set({ value: newValue.trim() })
      .where(
        and(
          eq(safetyObservationOptions.field, field),
          eq(safetyObservationOptions.value, oldValue)
        )
      );

    return { success: true, message: "Option updated successfully" };
  } catch (error: any) {
    console.error("Error updating option:", error);
    throw new Error(error.message || "Error updating option");
  }
}

// Initialize default options if table is empty
export async function initializeDefaultOptions() {
  try {
    const count = await db.select().from(safetyObservationOptions);
    
    if (count.length === 0) {
      const defaultOptions = [
        { field: "department" as OptionField, value: "Production" },
        { field: "department" as OptionField, value: "Safety" },
        { field: "department" as OptionField, value: "HR" },
        { field: "department" as OptionField, value: "IT" },
        { field: "hazard" as OptionField, value: "Slip" },
        { field: "hazard" as OptionField, value: "Fire" },
        { field: "hazard" as OptionField, value: "Chemical" },
        { field: "hazard" as OptionField, value: "Electrical" },
        { field: "observation_type" as OptionField, value: "safety_round" },
        { field: "observation_type" as OptionField, value: "Gemba round" },
        { field: "observation_type" as OptionField, value: "safety_inspection" },
      ];

      await db.insert(safetyObservationOptions).values(
        defaultOptions.map(opt => ({
          field: opt.field,
          value: opt.value,
          isActive: true,
        }))
      );

      return { success: true, message: "Default options initialized" };
    }
    
    return { success: true, message: "Options already exist" };
  } catch (error: any) {
    console.error("Error initializing options:", error);
    throw new Error(error.message || "Error initializing options");
  }
}
