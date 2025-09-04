import axios from 'axios';
import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Bounce, toast } from 'react-toastify';

export default function Note({ note, handleUpdate, getNote }) {

    async function deleteNote(id) {

        return axios.delete(`https://note-sigma-black.vercel.app/api/v1/notes/${id}`, {
            headers: {
                token: localStorage.getItem('token')
            }
        })
            .then(() => {
                toast.success('Note Deleted successfully!', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    transition: Bounce,
                });
                getNote()
            })
            .catch(err => {
                toast.error(err.response.data.msg, {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    transition: Bounce,
                });
            });
    }

    return (
        <div >
            <Card>
                <Card.Body>
                    <Card.Title>{note.title}</Card.Title>
                    <hr />
                    <div className="flex items-center justify-between">
                        <div className="">
                            {note.content}
                        </div>
                        <div className="">
                            <Button onClick={() => deleteNote(note._id)} variant="danger"><i class="fa-solid fa-trash-can"></i></Button>
                            <Button className='mx-2' onClick={handleUpdate} variant="success"><i class="fa-solid fa-pen"></i></Button>
                        </div>
                    </div>

                </Card.Body>
            </Card>
        </div>
    );
}
