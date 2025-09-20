
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes:0,
      dislikes:0,
      handleLike:()=> {
        this.setState((prevState)=>({
          likes: prevState.likes +1
        }));
      },
      handleDislike:() =>{
        this.setState((prevState)=>({
          dislikes: prevState.dislikes +1
        }))
      }
    };
  }
  render() {
    return (
     <>
     <div className='content-rating'>
      <div id="reactInfo">
       From this day forward, let us make each decision with our best interests in mind. Let us  believe in ourselves so that we may reach our goals and fulfill our dreams. Let us be the best that we can be so that we may fill our lives and the lives of those closest to us with happiness and with pride. We’ve already taken the first step by making it to this ceremony today — now, its time to take the next steps in the journey that is our lives and begin to build our futures.                    
      </div>
      <div className='rating-button'>
        <button className="like-button" onClick={this.state.handleLike}>
          Like ({this.state.likes})
        </button>
        <button className="dislike-button" onClick={this.state.handleDislike}>
          Dislike ({this.state.dislikes})
        </button>
      </div>
     </div>
     </>
    );
  }
}

export default ContentRating;
