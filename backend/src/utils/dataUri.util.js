import DataUriParser from 'datauri/parser.js'
import path, { extname } from 'path'

const parser = new DataUriParser();

const getDataUri = (file)=>{
    const extName = path.extname(file.originalname).toString(); //? the file uploaded through multer the extension name will be converted to string
    return parser.format(extName,file.buffer).content; //? convert the photo into base64
}

export default getDataUri;