// pages/order/balance/balance.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    cartList:[],
    sumMonney: 0,
    cutMonney: 0,
    note: '',
    max: '20',
    taken: '',
  },
  //实时监控textarea值，采用同步的方式存储note值
  listenerTextarea:function(e){
     var note=e.detail.value
     wx.setStorageSync('note', note)
  },
  // 点击“去支付”
  gotopay: function(e) {
        wx.showToast({
        title: '支付成功',
        icon: 'success',
        duration: 2000,
        success: function () {
          setTimeout(function () {
            wx.navigateTo({
              url: '../detail/detail'
            })
          })
        }
      })
    },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    var cartList=wx.getStorageSync('cartList')
    // 计算总价
    var sum = 0;
    for (var i in cartList) {
      sum += cartList[i].price * cartList[i].number
    }
    if(sum>50){
      sum-=10
    }
    this.setData({
      cartList:cartList,
      sumMonney:sum,

    })
    
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {
    
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})