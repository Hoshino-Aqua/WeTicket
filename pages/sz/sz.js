// pages/sz/sz.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    nick:"点击登录",//名称
    tousrc:"/images/tx.png"//头像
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
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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

  }
})