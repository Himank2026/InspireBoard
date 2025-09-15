import React from 'react'; // Corrected line
import { useState } from 'react';
import './comments.css';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import EmojiPicker from "emoji-picker-react";




const Comments = () => {
  const [open, setOpen] = useState(false);
  // 1. State to control the input field's text
  const [commentText, setCommentText] = useState("");

  // 2. Function to handle the emoji click event
  const handleEmojiClick = (emojiObject) => {
    setCommentText((prev) => prev + emojiObject.emoji);
    
  };

  return (
    <div className='comments'>
      <div className='commentsList'>
        <span className='commentsCount'>7 comments</span>

        {/* Comment 1 */}
        <div className='comment'>
          <AccountCircleIcon className='profile' />
          <div className='commentContent'>
            <span className='userName'>Himank Gahlawat</span>
            <p className='commentText'>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Animi possimus  hic sit.
            </p>
            <span className='commentTime'>1h</span>
          </div>
        </div>

        {/* Comment 2 */}
        <div className='comment'>
          <AccountCircleIcon />
          <div className='commentContent'>
            <span className='userName'>Himank Gahlawat</span>
            <p className='commentText'>
              Lorem ipsum dolor, sit amet consectetur adipisicing elam lit? Ut, hic sit.
            </p>
            <span className='commentTime'>1h</span>
          </div>
        </div>

        {/* Comment 3 */}
        <div className='comment'>
          <AccountCircleIcon />
          <div className='commentContent'>
            <span className='userName'>Himank Gahlawat</span>
            <p className='commentText'>
              Lorem ipsum dolor, sit amet consectetuunt quisquam lit? Ut, hic sit.
            </p>
            <span className='commentTime'>1h</span>
          </div>
        </div>

        {/* Comment 4 */}
        <div className='comment'>
          <AccountCircleIcon />
          <div className='commentContent'>
            <span className='userName'>Himank Gahlawat</span>
            <p className='commentText'>
              Lorem ipsum dolor, sit amet consectetur adipiUt, hic sit.
            </p>
            <span className='commentTime'>1h</span>
          </div>
        </div>

         {/* Comment 4 */}
         <div className='comment'>
          <AccountCircleIcon />
          <div className='commentContent'>
            <span className='userName'>Himank Gahlawat</span>
            <p className='commentText'>
              Lorem ipsum dolor, sit amet consectetur adipiUt, hic sit.
            </p>
            <span className='commentTime'>1h</span>
          </div>
        </div>



         {/* Comment 4 */}
         <div className='comment'>
          <AccountCircleIcon />
          <div className='commentContent'>
            <span className='userName'>Himank Gahlawat</span>
            <p className='commentText'>
              Lorem ipsum dolor, sit amet consectetur adipiUt, hic sit.
            </p>
            <span className='commentTime'>1h</span>
          </div>
        </div>





         {/* Comment 4 */}
         <div className='comment'>
          <AccountCircleIcon />
          <div className='commentContent'>
            <span className='userName'>Himank Gahlawat</span>
            <p className='commentText'>
              Lorem ipsum dolor, sit amet consectetur adipiUt, hic sit.
            </p>
            <span className='commentTime'>1h</span>
          </div>
        </div>




         {/* Comment 4 */}
         <div className='comment'>
          <AccountCircleIcon />
          <div className='commentContent'>
            <span className='userName'>Himank Gahlawat</span>
            <p className='commentText'>
              Lorem ipsum dolor, sit amet consectetur adipiUt, hic sit.
            </p>
            <span className='commentTime'>1h</span>
          </div>
        </div>






         {/* Comment 4 */}
         <div className='comment'>
          <AccountCircleIcon />
          <div className='commentContent'>
            <span className='userName'>Himank Gahlawat</span>
            <p className='commentText'>
              Lorem ipsum dolor, sit amet consectetur adipiUt, hic sit.
            </p>
            <span className='commentTime'>1h</span>
          </div>
        </div>
      </div>

      <form className='commentForm'>
  {/* Add the `value` prop here */}
  <input 
    type='text' 
    placeholder='Add a Comment' 
    spellCheck='false' 
    value={commentText} 
    onChange={(e) => setCommentText(e.target.value)} 
  />
  <div className='emoji'>
    <div onClick={() => setOpen(prev => !prev)}>😊</div>
    {open && (
      <div className='emojiPicker'>
        {/* Add the `onEmojiClick` prop here */}
        <EmojiPicker 
          onEmojiClick={handleEmojiClick}
          height={350} 
          width={300} 
        />
      </div>
    )}
  </div>
</form>

    </div>
  );
};

export default Comments;
