import axios from "axios";
import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { Bounce, toast } from "react-toastify";

function ModalComponent({ show, handleClose, getNote, isUpdateMode, selectedNote }) {
    const [titleNote, setTitleNote] = useState("");
    const [contentNote, setContentNote] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // ✅ Fixed AddNote
    function AddNote() {

        setIsLoading(true)

        axios
            .post(
                "https://note-sigma-black.vercel.app/api/v1/notes",
                {
                    title: titleNote,
                    content: contentNote,
                },
                {
                    headers: {
                        token: `${localStorage.getItem("token")}`,
                    },
                }
            )
            .then((res) => {
                toast.success('Note added successfully!', {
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
                // console.log("Note added:", res.data);
                handleClose();

                getNote()

            })
            .catch((err) => {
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

            }).finally(() => {
                setIsLoading(false)
            });
    }


    function updateNote() {
        setIsLoading(true)
        axios.put(`https://note-sigma-black.vercel.app/api/v1/notes/${selectedNote._id}`,
            { title: titleNote, content: contentNote },
            {
                headers: {
                    token: `${localStorage.getItem("token")}`,
                },
            }).then((res) => {
                toast.success('Note Updated successfully!', {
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
            .catch((err) => {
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

            }).finally(() => {
                setIsLoading(false)
                handleClose()
            })
    }

   

    useEffect(() => {

        if (selectedNote != null) {
            setContentNote(selectedNote.content)
            setTitleNote(selectedNote.title)
        }
        else {
            setContentNote("")
            setTitleNote("")
        }
    }, [show])

    function handleSubmit(e) {
        e.preventDefault();
        if (isUpdateMode) {
            updateNote()
        }
        else {
            AddNote()
        }
    }

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>{isUpdateMode ? "Update Note" : "Add Note"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" controlId="noteTitle">
                        <Form.Label>Title</Form.Label>
                        <Form.Control
                            onChange={(e) => setTitleNote(e.target.value)}
                            name="title"
                            value={titleNote}
                            type="text"
                            placeholder="Add note"
                            autoFocus
                        />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="noteContent">
                        <Form.Label>Content</Form.Label>
                        <Form.Control
                            name="content"
                            onChange={(e) => setContentNote(e.target.value)}
                            value={contentNote}
                            as="textarea"
                            placeholder="Content"
                            rows={3}
                        />
                    </Form.Group>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>
                            Close
                        </Button>
                        {isUpdateMode ? <Button variant="warning" type="submit">
                            {isLoading ? "Loading..." : "Update Note"}
                        </Button> : <Button variant="primary" type="submit">
                            {isLoading ? "Loading..." : "Add Note"}
                        </Button>}
                    </Modal.Footer>
                </Form>
            </Modal.Body>
        </Modal>
    );
}

export default ModalComponent;
