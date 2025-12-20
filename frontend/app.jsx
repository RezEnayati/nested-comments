const API_URL = 'http://127.0.0.1:8000/api/comments/';

function App() {
    //States
    const [comments, setComments] = React.useState([]);

    const [showAddForm, setShowAddForm] = React.useState(false);

    const [newText, setNewText] = React.useState('');

    const [editingId, setEditingId] = React.useState(null);

    const [editText, setEditText] = React.useState('');

    //fetch comments from API 
    function fetchComments() {
        fetch(API_URL)
            .then(function(res) {
                return res.json();
            })
            .then(function(data) {
                setComments(data);
            });
    }

    //Load the comments on startup
    React.useEffect(function() {
        fetchComments();
    }, []);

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

    return (
        <div>
            <h1>Comments</h1>
            
            <button className="add-btn" onClick={function() { setShowAddForm(!showAddForm); }}>
                {showAddForm ? 'Cancel' : 'Add Comment'}
            </button>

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