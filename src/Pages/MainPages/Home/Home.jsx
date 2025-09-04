import { useEffect, useState } from "react";
import ModalComponent from "../../../Components/Modal/ModalComponent";
import axios from "axios";
import Note from "../../../Components/Note";

export default function Home() {

    const [show, setShow] = useState(false);

    const [allNotes, setAllNotes] = useState(null)

    const [isUpdateMode, setIsUpdateMode] = useState(false)

    let [totalNotes, setTotalNotes] = useState(0)


    const [selectedNote, setSelectedNote] = useState(null)


    const handleClose = () => {
        setShow(false);
        setIsUpdateMode(false);
        setSelectedNote(null)
    };
    const handleShow = () => setShow(true);

    function handleUpdate(note) {
        setShow(true)
        setIsUpdateMode(true)
        setSelectedNote(note)
    }

    function getNote() {

        axios
            .get(
                "https://note-sigma-black.vercel.app/api/v1/notes",
                {
                    headers: {
                        token: `${localStorage.getItem("token")}`,
                    },
                }
            )
            .then((res) => {
                console.log(res);
                setAllNotes(res.data.notes)
                setTotalNotes(res.data.notes.length)
            })
            .catch((err) => {
                console.log(err);
            });

    }

    useEffect(() => { getNote() }, [])

    return (
        <>




            <ModalComponent selectedNote={selectedNote} isUpdateMode={isUpdateMode} getNote={getNote} show={show} handleClose={handleClose} />



            <div className="container my-1">
                <div className="flex items-center justify-between"><h1 className="my-5">Total Notes : {totalNotes}</h1>
                    <div>
                        <button variant=" primary" className="btn btn-primary" onClick={handleShow}>
                            <i class="fa-solid fa-circle-plus"></i>  Add Note
                        </button>
                    </div></div>
                <div className="row g-3">
                    {allNotes != null ? allNotes?.map((note) => <Note selectedNote={selectedNote} handleUpdate={() => handleUpdate(note)} note={note} key={note._id} getNote={getNote} />) : <>
                        <h1>No data found!</h1>
                    </>}
                </div>
            </div>
        </>
    )
}
