import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import API from '../services/api';

const socket = io('http://localhost:5000');

export default function Chat() {

    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState('');

    const token = localStorage.getItem('token');
    const myId = localStorage.getItem('userId');
    const myName = localStorage.getItem('userName');

    const messagesEndRef = useRef(null);

    useEffect(() => {

        loadUsers();

        socket.emit(
            'join',
            myId
        );

        socket.on(
            'newMessage',
            (data) => {

                if (
                    selectedUser &&
                    (
                        data.senderId === selectedUser._id ||
                        data.receiverId === selectedUser._id
                    )
                ) {

                    setMessages(prev => [
                        ...prev,
                        data
                    ]);

                }

            }
        );

        return () => {
            socket.off('newMessage');
        };

    }, [selectedUser]);

    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth'
        });

    }, [messages]);

    const loadUsers = async () => {

        try {

            const response = await API.get(
                '/users',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const selectUser = async (user) => {

        setSelectedUser(user);

        try {

            const response = await API.get(
                `/chat/messages/${user._id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessages(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const sendMessage = async () => {

        if (
            !message.trim() ||
            !selectedUser
        ) {
            return;
        }

        try {

            await API.post(
                '/chat/send',
                {
                    receiverId: selectedUser._id,
                    message
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const newMessage = {
                senderId: myId,
                receiverId: selectedUser._id,
                message
            };

            setMessages(prev => [
                ...prev,
                newMessage
            ]);

            socket.emit(
                'privateMessage',
                newMessage
            );

            setMessage('');

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div
            style={{
                display: 'flex',
                height: '100vh'
            }}
        >

            <div
                style={{
                    width: '280px',
                    borderRight: '1px solid #ddd',
                    overflowY: 'auto'
                }}
            >

                <div
                    style={{
                        padding: '15px',
                        background: '#128C7E',
                        color: '#fff',
                        fontWeight: 'bold'
                    }}
                >

                    {myName}

                </div>

                {
                    users.map(user => (

                        <div
                            key={user._id}
                            onClick={() =>
                                selectUser(user)
                            }
                            style={{
                                padding: '15px',
                                cursor: 'pointer',
                                borderBottom:
                                    '1px solid #eee',
                                background:
                                    selectedUser?._id === user._id
                                        ? '#f0f0f0'
                                        : '#fff'
                            }}
                        >

                            {user.name}

                        </div>

                    ))
                }

            </div>

            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column'
                }}
            >

                <div
                    style={{
                        padding: '15px',
                        borderBottom:
                            '1px solid #ddd',
                        background: '#f8f8f8'
                    }}
                >

                    {
                        selectedUser
                            ? selectedUser.name
                            : 'Select User'
                    }

                </div>

                <div
                    style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: '20px',
                        background: '#ECE5DD'
                    }}
                >

                    {
                        messages.map(
                            (msg, index) => {

                                const senderId =
                                    typeof msg.senderId === 'object'
                                        ? msg.senderId._id
                                        : msg.senderId;

                                const isMine =
                                    senderId === myId;

                                return (

                                    <div
                                        key={index}
                                        style={{
                                            display: 'flex',
                                            justifyContent:
                                                isMine
                                                    ? 'flex-end'
                                                    : 'flex-start',
                                            marginBottom: '10px'
                                        }}
                                    >

                                        <div
                                            style={{
                                                background:
                                                    isMine
                                                        ? '#DCF8C6'
                                                        : '#fff',
                                                padding: '10px',
                                                borderRadius: '10px',
                                                maxWidth: '300px'
                                            }}
                                        >

                                            {msg.message}

                                        </div>

                                    </div>

                                );

                            }
                        )
                    }

                    <div ref={messagesEndRef}></div>

                </div>

                {
                    selectedUser && (

                        <div
                            style={{
                                padding: '15px',
                                display: 'flex',
                                borderTop:
                                    '1px solid #ddd',
                                background: '#f8f8f8'
                            }}
                        >

                            <input
                                value={message}
                                onChange={(e) =>
                                    setMessage(
                                        e.target.value
                                    )
                                }
                                placeholder="Type a message..."
                                style={{
                                    flex: 1,
                                    padding: '10px'
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        sendMessage();
                                    }
                                }}
                            />

                            <button
                                onClick={sendMessage}
                                style={{
                                    marginLeft: '10px',
                                    padding:
                                        '10px 20px'
                                }}
                            >

                                Send

                            </button>

                        </div>

                    )
                }

            </div>

        </div>

    );

}
