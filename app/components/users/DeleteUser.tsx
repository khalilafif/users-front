import {useState, useEffect } from 'react';

interface Props {
  isOpen: boolean;
  onDelete: () => Promise<void>;
  onClose: () => void;
}
export default function DeleteUser({
    isOpen,
    onDelete,
    onClose
}: Props) {
  const [openModal, setModal] = useState(isOpen);
   useEffect(() => {
    handleModal();
    }, [isOpen]);

  const handleModal = () => {
    setModal(!openModal)
    if (!openModal) {
    }
  }
  const handleDelete = () => {
    onDelete(); // Call the onDelete function
    setModal(false); // Close the modal after deletion
  }
  return (
    <div>
      {openModal &&
        <div className='fixed top-0 left-0 w-full h-full bg-gray-300 flex justify-center items-center'>
          <div className='max-w-[460px] bg-white shadow-lg py-2 rounded-md'>
            <h2 className='text-sm font-medium text-gray-900 border-b border-gray-300 py-3 px-4 mb-4'>Confirm Deletion</h2>
            <div className='px-4 pb-4'>
              <p className='text-sm font-medium text-gray-700'>Are you sure you want to delete this user?</p>
            </div>
            <div className='border-t border-gray-300 flex justify-between items-center px-4 pt-2'>
              <div className='text-sm font-medium text-gray-700'>
                <button
                  type='button'
                  className='h-8 px-2 text-sm rounded-md bg-blue-700 text-white'
                  onClick={handleDelete}
                >
                  Confirm
                </button>
              </div>
              <button
                type='button'
                className='h-8 px-2 text-sm rounded-md bg-red-700 text-white'
                onClick={handleModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      }

    </div>
  );
};
