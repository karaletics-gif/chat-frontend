export default function Sidebar({
    users,
    onSelect
}) {

    return (

        <div
            style={{
                width: 250,
                borderRight:
                    '1px solid #ccc'
            }}
        >

            {
                users.map(
                    (user) => (

                        <div
                            key={user._id}
                            onClick={() =>
                                onSelect(
                                    user
                                )
                            }
                            style={{
                                padding: 15,
                                cursor:
                                    'pointer'
                            }}
                        >

                            {user.name}

                        </div>

                    )
                )
            }

        </div>

    );

}