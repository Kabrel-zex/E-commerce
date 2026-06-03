import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { useState } from "react"

const InputFile = () => {
    const [file, setFile] = useState<File | null>(null)

    return (
        <div>
            <Avatar className={``}>
                <AvatarImage src={`${file ? file.webkitRelativePath.toString() : ""}`}></AvatarImage>
            </Avatar>
            <Input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.item(0) || null)}
            />
        </div>
    )
}