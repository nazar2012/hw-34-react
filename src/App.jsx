
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useContactsStore } from "./store/useContactsStore";

import {
    fetchContacts,
    addContact,
    deleteContact,
    changeFilter,
    selectAllContacts,
} from "./redux/contactsSlice";

import ContactForm from "./components/ContactForm/ContactForm";
import SearchBox from "./components/SearchBox/SearchBox";
import ContactList from "./components/ContactList/ContactList";

import "./App.css";

function App() {
    const dispatch = useDispatch();

    const contacts = useSelector(selectAllContacts);
    const filter = useSelector((state) => state.filter);
    const isLoading = useSelector((state) => state.isLoading);
    const error = useSelector((state) => state.error);

    const isOpen = useContactsStore((state) => state.isOpen);
    const openModal = useContactsStore((state) => state.openModal);
    const closeModal = useContactsStore((state) => state.closeModal);

    useEffect(() => {
        dispatch(fetchContacts());
    }, [dispatch]);

    const filteredContacts = contacts.filter((contact) =>
        contact.name.toLowerCase().includes(filter.toLowerCase())
    );

    const handleAdd = async (contact) => {
        const isDuplicate = contacts.some(
            (item) =>
                item.name.toLowerCase() ===
                contact.name.toLowerCase()
        );

        if (isDuplicate) {
            alert("Такий контакт вже існує");
            return false;
        }

        try {
            await dispatch(addContact(contact)).unwrap();
            return true;
        } catch {
            return false;
        }
    };

    const handleDelete = (id) => {
        dispatch(deleteContact(id));
    };

    const handleFilterChange = (value) => {
        dispatch(changeFilter(value));
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>Phonebook</h1>
                <p>Your personal contact manager</p>
            </header>

            <section className="form-section">
                <div className="section-heading">
                    <h2>Add contact</h2>

                    <button
                        className="toggle-button"
                        onClick={isOpen ? closeModal : openModal}
                    >
                        {isOpen ? "Hide" : "Show"}
                    </button>
                </div>

                {isOpen && <ContactForm onAdd={handleAdd} />}
            </section>

            <section className="contacts-section">
                <h2>Contacts</h2>

                <SearchBox
                    filter={filter}
                    onChange={handleFilterChange}
                />

                {isLoading && (
                    <p className="status-message">Loading...</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <ContactList
                    contacts={filteredContacts}
                    onDelete={handleDelete}
                />
            </section>
        </div>
    );
}

export default App;
