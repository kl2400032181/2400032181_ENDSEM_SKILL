const UsersList = (props) => {
    const {users} =props;
    return (
        <div>
            <table border={1} cellspacing={0} align="center">
                <thead>
                    <tr>
                        <th>USERNAME</th>
                        <th>EMAIL</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user,index) => (
                            <tr key={index}>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default UsersList