const API_URL = 'http://127.0.0.1:8000/api/comments/';
const API_URL_SORT = 'http://127.0.0.1:8000/api/sortMode/1/';

function App() {
    //States
    const [comments, setComments] = React.useState([]);
    const [showAddForm, setShowAddForm] = React.useState(false);
    const [newText, setNewText] = React.useState('');
    const [editingId, setEditingId] = React.useState(null);
    const [editText, setEditText] = React.useState('');
    const [sortMode, setSortMode] = React.useState('');

    //fetch comments from API 
    function fetchComments() {
        fetch(API_URL + '?ordering=' + sortMode)
            .then(function(res) {
                return res.json();
            })
            .then(function(data) {
                setComments(data);
            });
    }

    function fetchSortMode(){
        fetch(API_URL_SORT)
            .then(res => res.json())
            .then(data => setSortMode(data.mode))
    }
    
    //Create new comment with admin name 
    function handleAdd() {
        fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                author: 'Admin',
                text: newText,
                date: new Date().toISOString(),
                likes: 0,
                image: ''
            })
        }).then(function() {
            setNewText('');
            setShowAddForm(false);
            fetchComments();
        });
    }

    //Update an existing coment's text
    function handleEdit(id) {
        var comment = comments.find(function(c) { return c.id === id; });
        fetch(API_URL + id + '/', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                author: comment.author,
                text: editText,
                date: comment.date,
                likes: comment.likes,
                image: comment.image
            })
        }).then(function() {
            setEditingId(null);
            setEditText('');
            fetchComments();
        });
    }

    function handleDelete(id) {
        fetch(API_URL + id + '/', {
            method: 'DELETE'
        }).then(function() {
            fetchComments();
        });
    }

    function startEdit(comment) {
        setEditingId(comment.id);
        setEditText(comment.text);
    }

    function cancelEdit() {
        setEditingId(null);
        setEditText('');
    }

    function updateSortMode(mode){
        fetch(API_URL_SORT, {
            method: 'PATCH',
            headers: {'content-type':'application/json'},
            body: JSON.stringify({
                mode: mode
            })
        })
    }

    function handleSortMode(mode){
        updateSortMode(mode);
        setSortMode(mode);
    }

    React.useEffect(function(){
        fetchComments();
    }, [sortMode]);


    //Load the comments on startup
    React.useEffect(function() {
        fetchSortMode();
    }, []);

    return (
        <div>
            <h1>Comments</h1>
            
            <button className="add-btn" onClick={function() { setShowAddForm(!showAddForm); }}>
                {showAddForm ? 'Cancel' : 'Add Comment'}
            </button>

            <select value={sortMode} onChange={(e)=>{handleSortMode(e.target.value)}}>
                <option value="-likes"> Most Likes</option>
                <option value="date"> Oldest</option>
                <option value="-date"> Newsest</option>
                <option value="id"> Id</option>
            </select>

            <strong>Sort Mode: {sortMode}</strong>

            {showAddForm && (
                <div className="comment">
                    <textarea
                        placeholder="Write a comment..."
                        value={newText}
                        onChange={function(e) { setNewText(e.target.value); }}
                    />
                    <button className="save-btn" onClick={handleAdd}>Submit</button>
                </div>
            )}

            {comments.map(function(comment) {
                return (
                    <div key={comment.id} className="comment">
                        <div className="comment-header">
                            <span className="author">{comment.author}</span>
                            <span className="date">{new Date(comment.date).toLocaleDateString()}</span>
                        </div>
                        
                        {editingId === comment.id ? (
                            <div>
                                <textarea
                                    value={editText}
                                    onChange={function(e) { setEditText(e.target.value); }}
                                />
                                <div className="buttons">
                                    <button className="save-btn" onClick={function() { handleEdit(comment.id); }}>Save</button>
                                    <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <p className="text">{comment.text}</p>
                                <span className="likes">👍 {comment.likes}</span>
                                {comment.image && (
                                    <img src={comment.image} alt="" className="comment-image" />
                                )}
                                <div className="buttons">
                                    <button className="edit-btn" onClick={function() { startEdit(comment); }}>Edit</button>
                                    <button className="delete-btn" onClick={function() { handleDelete(comment.id); }}>Delete</button>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);