<div className="comments">
                {comments.map(function (comment) {
                    return (
                        <div key={comment.id} className="comment">
                            <h2>{comment.name}</h2>
                            <p>{comment.body}</p>
                            <p>{comment.email}</p>
                            <p>{comment.body}</p>
                        </div>
                    )
                })}
            </div>
            