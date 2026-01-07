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

    // find the parent comments 
    var topLevel = comments.filter((c) => c.parent === 0);

    function renderComment(comment, depth){
        var childern = comments.filter(function(c){
            return c.parent === comment.commentId
        });

        return (
            <div key={comment.id} style={{marginLeft: depth * 30 + 'px'}}>
            <div className="comment">
                <strong>{comment.author}</strong>
                <p>{comment.text}</p>
                <span> 👍 {comment.likes}</span>
                {comment.image && <img src={comment.image} style={{maxWidth: '100px'}} />}
            </div>
            {childern.map(function(child){
                return renderComment(child, depth + 1)
            })}
            </div>
        )
    }
    

    return (
        <div>
            <h1>Comments ({comments.length})</h1>
            <select value={sortMode} onChange={(e) => handleSortMode(e.target.value)}>
                <option value="-likes">Most Likes</option>
                <option value="-date">Newest</option>
                <option value="date">Oldest</option>
            </select>

            {topLevel.map(function(comment) {
                return renderComment(comment, 0);
            })}
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);