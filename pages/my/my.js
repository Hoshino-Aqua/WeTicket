// pages/my/my.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    nick:"点击登录",//名称
    tousrc:"/images/tx.png"//头像
  },
  //登入
  getuserinfo(){
    let that = this
    wx.getUserProfile({
      desc: '用户完善个人信息',
      success:(res)=>{
        console.log("个人信息",res.userInfo)
        wx.cloud.callFunction({
          name:"openid",
          success(res){
            wswx.setStorageSync('openid',res.result.openid)
            console.log("唯一标识",res.result.openid)
          }
        })
        //信息渲染到界面
        that.setData({
          nick:res.userInfo.nickName,
          tousrc:res.userInfo.avatarUrl,
          judgedeng:true
        })
        //缓存
        wx.setStorageSync('message', res.userInfo)
      }
    })
  },
//渲染页面
onLoad:function(options){
  var that = this
  if(wx.getStorageSync('message')){
    console.log("success")
    let nick=wx.getStorageSync('message')
    that.setData({
      nick:nick.nickName,
      tousrc:nick.avatarUrl,
      judgedeng:true
    })
  }
},

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },
  // 退出登入
  cancledeng(){
    let that = this
    wx.showModal({
      title: '退出登录',
      content: '下次再来',
      complete: (res) => {
        if (res.confirm==true) {
          wx.removeStorageSync('message')//删除用户缓存
          that.setData({
            tousrc:"/images/tx.png",
            judgedeng:false
          })
          wx.showToast({
            title: '已退出',
            icon:"none"
          })
        }
      }
    })
  },
    gostart: function() {
    wx.navigateTo({
      url: '../sz/sz',
    })
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },
})