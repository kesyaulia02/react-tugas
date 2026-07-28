export default function Table() {
    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th className="border px-5 py-2">Nama</th>
                        <th className="border px-5 py-2">Jurusan</th>
                        <th className="border px-5 py-2">Kelas</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td className="border px-5 py-2">Kesya</td>
                        <td className="border px-5 py-2">RPL</td>
                        <td className="border px-5 py-2">XI RPL 5</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}