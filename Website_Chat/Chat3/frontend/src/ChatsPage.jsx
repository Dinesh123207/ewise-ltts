import { PrettyChatWindow } from 'react-chat-engine-pretty';

const ChatsPage = (props) => {
    return (
        <div className="background">
            <div className='chat-wrapper'>
                <PrettyChatWindow
                    projectId={import.meta.env.VITE_CHAT_ENGINE_PROJECT_ID}
                    username={props.user.username}
                    secret={props.user.secret}
                />
                <div style = {{ color: "black", backgroundColor: "white"}}>
                    <a style = {{color: "black", textDecoration: "none"}}href = "https://tourmaline-fairy-9e011a.netlify.app/">Video Call</a>
                </div>
            </div>
        </div>
    );
}

export default ChatsPage