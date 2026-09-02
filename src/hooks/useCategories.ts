import { useState } from "react";
import type { Category } from "../data/defaultCategories";
import { defaultCategories } from "../data/defaultCategories";

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>(defaultCategories);

  const handleSubcategoryChange = (
    catIndex: number,
    subIndex: number,
    value: string,
  ) => {
    setCategories((prev) =>
      prev.map((cat, cIdx) => {
        if (cIdx !== catIndex) return cat;
        return {
          ...cat,
          subcategories: cat.subcategories.map((sub, sIdx) =>
            sIdx === subIndex ? { ...sub, value } : sub
          ),
        };
      })
    );
  };

  const handleSubcategoryLabelChange = (
    catIndex: number,
    subIndex: number,
    label: string,
  ) => {
    setCategories((prev) =>
      prev.map((cat, cIdx) => {
        if (cIdx !== catIndex) return cat;
        return {
          ...cat,
          subcategories: cat.subcategories.map((sub, sIdx) =>
            sIdx === subIndex ? { ...sub, label } : sub
          ),
        };
      })
    );
  };

  const addSubcategory = (catIndex: number) => {
    setCategories((prev) =>
      prev.map((cat, cIdx) => {
        if (cIdx !== catIndex) return cat;
        return {
          ...cat,
          subcategories: [...cat.subcategories, { label: "", value: "" }],
        };
      })
    );
  };

  const deleteSubcategory = (catIndex: number, subIndex: number) => {
    setCategories((prev) =>
      prev.map((cat, cIdx) => {
        if (cIdx !== catIndex) return cat;
        return {
          ...cat,
          subcategories: cat.subcategories.filter((_, sIdx) => sIdx !== subIndex),
        };
      })
    );
  };

  const deleteCategory = (index: number) => {
    setCategories((prev) => prev.filter((_, cIdx) => cIdx !== index));
  };

  const addCategory = (title: string) => {
    if (!title || !title.trim()) return;
    const newCategory: Category = {
      title: title.trim(),
      subcategories: [],
    };

    setCategories((prev) => [...prev, newCategory]);
  };

  return {
    categories,
    addCategory,
    setCategories,
    handleSubcategoryChange,
    handleSubcategoryLabelChange,
    addSubcategory,
    deleteSubcategory,
    deleteCategory,
  };
}

export default useCategories;
