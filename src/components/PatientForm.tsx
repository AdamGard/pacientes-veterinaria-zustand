import {useForm} from 'react-hook-form'
import Errors from './Errors';
import type { DraftPatient } from '../types';
import { usePatientStore } from '../store/store';

export default function PatientForm() {
    //const addPatient = usePatientStore((state) => state.addPatient); // o también podrías usar:
    const {addPatient} = usePatientStore();
    const {register, handleSubmit, formState: { errors }} = useForm<DraftPatient>();
    const registerPatient = (data: DraftPatient) =>{
        addPatient(data);
    }

  return (
    <div className='md-1/2 lg:w-2/5 mx-5'>
        <h2 className='font-black text-3xl text-center'>Seguimiento de Pacientes</h2>

        <p className='text-lg mt-5 text-center mb-10'>
            Añade Pacientes y {''}
            <span className='text-indigo-600 font-bold'>Administralos</span>
        </p>

        <form className='bg-white shadow-md rounded-lg py-10 px-5 mb-10'
        noValidate
        onSubmit={handleSubmit(registerPatient)}>
            <div className='mb-5'>
                <label htmlFor="name" className='text-sm uppercase font-bold'>Paciente</label>
                <input
                    id="name"
                    className='w-full p-3 border border-gray-300'
                    placeholder='Nombre del Paciente' 
                    type="text" 
                    {...register('name',{
                        required: 'El nombre del paciente es obligatorio',
                    })}/>
                    {errors.name && <Errors>{errors.name?.message?.toString()}</Errors>}
                    
            </div>
            <div className='mb-5'>
                <label htmlFor="careTaker" className='text-sm uppercase font-bold'>
                    Propietario
                </label>
                <input
                    id="careTaker"
                    className='w-full p-3 border border-gray-300'
                    placeholder='Nombre del Propietario'
                    type="text" 
                    {...register('careTaker',{
                        required: 'El nombre del propietario es obligatorio',
                    })}/>
                    {errors.careTaker && <Errors>{errors.careTaker?.message?.toString()}</Errors>}
            </div>
            <div className='mb-5'>
                <label htmlFor="email" className='text-sm uppercase font-bold'>
                    Email
                </label>
                <input
                    id='email'
                    className='w-full p-3 border border-gray-300'
                    placeholder='Email de registro'
                    type="email" 
                    {...register("email", {
                        required: "El Email es Obligatorio",
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Email No Válido'
                        }
                        })} />
                    {errors.email && <Errors>{errors.email?.message?.toString()}</Errors>}
            </div>
            <div className='mb-5'>
                <label htmlFor="date" className='text-sm uppercase font-bold'>
                    Fecha de alta
                </label>
                <input
                    id='date'
                    className='w-full p-3 border border-gray-300'
                    type="date"
                    {...register('date',{
                        required: 'La fecha de alta es obligatoria',
                    })}/>
                    {errors.date && <Errors>{errors.date?.message?.toString()}</Errors>}
            </div>
            <div className='mb-5'>
                <label htmlFor="symptoms" className='text-sm uppercase font-bold'>
                    Síntomas
                </label>
                <textarea 
                    id="symptoms"
                    className='w-full p-3 border border-gray-300'
                    {...register('symptoms',{
                        required: 'Los síntomas son obligatorios',
                    })}/>
                    {errors.symptoms && <Errors>{errors.symptoms?.message?.toString()}</Errors>}
            </div>
            <input 
                type="submit"
                className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
                value="Guardar Paciente" 
            />
        </form>
    </div>
  )
}
