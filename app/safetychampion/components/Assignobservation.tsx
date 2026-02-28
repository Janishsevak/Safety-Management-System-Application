"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { Departmentlist, hazardTypes, ObservationFormData, observationFormSchema, ObservationTypes } from "../feature/auth/capa.schema"
import { useForm } from "react-hook-form"
import { useState } from "react"



export default function Safetyobservation({ setonclick }: { setonclick: React.Dispatch<React.SetStateAction<boolean>>; }) {

  const { register, handleSubmit, formState: { errors } } = useForm<ObservationFormData>({
    resolver: zodResolver(observationFormSchema),
  });
  const onsubmit = (data: ObservationFormData) => {
    console.log(data);

  }
  const onError = (errors: any) => {

  }
  return (
    <div className="w-full h-full flex items-center justify-center">
  )
}