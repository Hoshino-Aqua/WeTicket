const app=getApp()
Page({
  data: {
    listData:[],
    cartList: '',
  },
  onLoad: function (options) {
    const db = wx.cloud.database()
    // 查询当前用户所有的 counters
    db.collection('indexs').get({
      success: res => {
        this.setData({
          listData:res.data,
        })
        console.log('[数据库] [查询记录] 成功: ', res)
      },
      fail: err => {
        wx.showToast({
          icon: 'none',
          title: '查询记录失败'
        })
        console.error('[数据库] [查询记录] 失败：', err)
      }
    })
  },
  gostartly: function() {
    wx.navigateTo({
      url: '../lvyou/lvyou',
    })
  },  
  gostartgl: function() {
    wx.navigateTo({
      url: '../gonglue/gonglue',
    })
  },
  godetail: function(e) {   // event事件对象
    var id = e.currentTarget.dataset.postid;
    console.log("点击了跳转商品详情",e);
    console.log("点击了跳转商品详情",id);
    wx.navigateTo({
       url: '../xiangqing/xiangqing?id='+id,
    }) 
 }, 
})