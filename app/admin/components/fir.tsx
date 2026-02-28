"use server"
import React from 'react';
import { getFIRById, handleSubmit } from '../../action/fir/action';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import FIRForm from '../../common/fir';


export default async function AdminFIR({ params }: { params: { id: number } }) {

const firDataFromDB = await getFIRById(params.id);

  return (

   <FIRForm data={firDataFromDB} isAdmin />

  );
}

