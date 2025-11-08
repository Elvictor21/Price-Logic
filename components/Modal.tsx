'use client'

import { addUserEmailToProduct } from '@/lib'
import { Dialog, DialogPanel, DialogTitle, Transition } from '@headlessui/react'
import Image from 'next/image'
import React, { FormEvent, Fragment, useState } from 'react'


interface Props{
  productId:string
}
const Modal = ({productId}:Props) => {
  const [isOpen, setIsOpen] = useState(false)
    const [isSubmitting,setIsSubmitting] = useState(false);
    const[email,setEmail]= useState("")

    const handleSubmit=async(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
      setIsSubmitting(true);

await addUserEmailToProduct(productId,email)

      setIsSubmitting(false)
      setEmail("")
      closeModal()
    }
  const openModal = () => setIsOpen(true)
  const closeModal = () => setIsOpen(false)

  return (
    <>
      <button type="button" className="btn" onClick={openModal}>
        Track
      </button>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeModal}>
          {/* Background overlay */}
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </Transition.Child>

          {/* Modal content */}
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="dialog-content bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
                <div className="flex justify-between items-center">
                  <div className="p-3 border border-gray-200 rounded-[10px]">
                    <Image
                      src="/assets/icons/logo.svg"
                      alt="logo"
                      width={28}
                      height={28}
                    />
                  </div>
                  <button
                    onClick={closeModal}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>

                <div className="mt-4">
                  <DialogTitle as="h3" className="text-lg font-semibold">
                   Stay updated with product pricing alerts right in your inbox!
                  </DialogTitle>
                  <p className="mt-2 text-sm text-gray-600">
                    Never miss your timely alerts.
                  </p>
                </div>

                <div>
                    <form className='flex flex-col mt-5' onSubmit={handleSubmit}>
                          <label htmlFor='email' className='text-sm font-medium text-gray-700'>
                            Email address
                          </label>
                          <div className="dialog-input_container">
                            <Image
                            src="/assets/icons/mail.svg"
                            alt="mail"
                            width={18}
                            height={18}/>
                             

                             <input
                             required
                             type="email"
                             id="email"
                             value={email}
                             onChange={(e)=> setEmail(e.target.value)}
                             placeholder='Enter your email address'
                             className='dialog-input'/>
                          </div>
                          <button type='submit' className='dialog-btn'>
                            {/* {isSubmitting ? 'Submitting...': "Track"} */}
                            Track

                          </button>
                    </form>
                </div>
              </DialogPanel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}

export default Modal
